import React, { useEffect, useRef, useState } from 'react';

interface ScrollRevealItemProps {
    children: React.ReactNode;
    delay?: number;
    className?: string;
}

export default function ScrollRevealItem({ children, delay = 0, className = '' }: ScrollRevealItemProps) {
    const [isVisible, setIsVisible] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            }
        );

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <div 
            ref={ref} 
            className={`${isVisible ? 'reveal-visible' : 'reveal-hidden'} ${className}`}
            style={{ animationDelay: `${delay}s` }}
        >
            {children}
        </div>
    );
}
