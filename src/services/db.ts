import { supabase } from './supabase';
import { createError } from '../lib/errors';
import { withRetry } from '../lib/retry';

export interface Sequence {
    id: string;
    user_id: string;
    input_offer: string;
    input_audience: string;
    input_benefit: string;
    input_cta: string;
    tone: string;
    status: string;
    created_at: string;
}

export interface Email {
    id: string;
    sequence_id: string;
    email_position: number;
    subject: string;
    body: string;
    angle?: string;
}

function handleDbError(error: any, fallbackCode: 'DB_SAVE_FAILED' | 'DB_FETCH_FAILED') {
    if (error?.code === '42501' || error?.message?.includes('RLS') || error?.message?.includes('permission')) {
        throw createError('DB_PERMISSION_DENIED');
    }
    if (error?.message?.includes('fetch') || error?.message?.includes('network')) {
        throw createError('NETWORK_OFFLINE');
    }
    throw createError(fallbackCode, error?.message);
}

export async function saveSequence(userId: string, inputData: any, emails: any[]) {
    return withRetry(async () => {
        const { data: sequence, error: seqError } = await supabase
            .from('sequences')
            .insert({
                user_id: userId,
                input_offer: inputData.offer || '',
                input_audience: inputData.audience || '',
                input_benefit: inputData.product || '',
                input_cta: inputData.firstName || '',
                tone: inputData.tone || 'Professional',
                status: 'generated'
            })
            .select()
            .single();

        if (seqError) {
            handleDbError(seqError, 'DB_SAVE_FAILED');
        }

        const emailsToInsert = emails.map(email => ({
            sequence_id: sequence.id,
            email_position: email.step,
            subject: email.subject,
            body: email.body,
            angle: email.angle || ''
        }));

        const { error: emailsError } = await supabase
            .from('emails')
            .insert(emailsToInsert);

        if (emailsError) {
            // Cleanup sequence if emails fail to maintain integrity
            await supabase.from('sequences').delete().eq('id', sequence.id);
            handleDbError(emailsError, 'DB_SAVE_FAILED');
        }

        return sequence;
    }, 2);
}

export async function getUserSequences(userId: string) {
    return withRetry(async () => {
        const { data, error } = await supabase
            .from('sequences')
            .select('*')
            .eq('user_id', userId)
            .order('created_at', { ascending: false });

        if (error) handleDbError(error, 'DB_FETCH_FAILED');
        return data;
    }, 2);
}

export async function getFullSequence(sequenceId: string) {
    return withRetry(async () => {
        const { data: sequence, error: seqError } = await supabase
            .from('sequences')
            .select('*')
            .eq('id', sequenceId)
            .single();

        if (seqError) handleDbError(seqError, 'DB_FETCH_FAILED');

        const { data: emails, error: emailsError } = await supabase
            .from('emails')
            .select('*')
            .eq('sequence_id', sequenceId)
            .order('email_position', { ascending: true });

        if (emailsError) handleDbError(emailsError, 'DB_FETCH_FAILED');

        return {
            ...sequence,
            emails: emails.map((e: any) => ({
                id: e.id,
                step: e.email_position,
                subject: e.subject,
                body: e.body
            }))
        };
    }, 2);
}

export async function deleteSequence(sequenceId: string) {
    return withRetry(async () => {
        const { error } = await supabase
            .from('sequences')
            .delete()
            .eq('id', sequenceId);

        if (error) handleDbError(error, 'DB_SAVE_FAILED');
    }, 2);
}
