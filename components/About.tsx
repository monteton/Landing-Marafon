import React from 'react';
import { AnimatedSection } from './AnimatedSection';

export const About: React.FC = () => {
    return (
        <section className="py-20 bg-background">
            <div className="container mx-auto px-6">
                <AnimatedSection>
                    <div className="flex flex-col md:flex-row items-center gap-12">
                        <div className="md:w-1/3 w-full flex justify-center">
                            <img 
                                src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=1840&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                                alt="Наталья Макаренко" 
                                className="rounded-xl shadow-2xl shadow-primary/20 object-cover w-full max-w-sm h-auto"
                            />
                        </div>
                        <div className="md:w-2/3">
                            <h3 className="text-4xl text-text-primary font-bold mb-4"><span className="text-primary">Знакомо?</span> Я знаю, что можно по другому.</h3>
                            <p className="text-2xl text-text-secondary mb-6">
                                Меня зовут Наталья Макаренко. Мне 53, и я живу в теле, которое люблю.
                            </p>
                            <p className="text-lg text-text-secondary/80 mb-6 leading-relaxed">
                                Вот уже несколько лет я помогаю женщинам стать лучшей версией себя, и я уверена, что у тебя всё получится! Марафон «Лучшая версия себя» - это <span className="font-bold text-text-primary">45 дней</span>, которые полностью изменят твоё отношение к себе, своему телу и своей жизни.
                            </p>
                        </div>
                    </div>
                </AnimatedSection>
            </div>
        </section>
    );
};