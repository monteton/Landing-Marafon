import React from 'react';
import { AnimatedSection } from './AnimatedSection';
import { CTAButton } from './CTAButton';

const bonuses = [
    "3 дополнительные тренировки для старта, чтобы получить максимальный результат",
    "Эксклюзивное меню.",
    "Знакомство с участницами и доступ в чат с поддержкой сразу после оплаты.",
    "Больше общения со мной лично."
];

const TitleIcon = () => (
    <svg className="h-12 w-auto inline-block mr-2" viewBox="0 0 24 28" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 28V8" stroke="#F09B32" strokeWidth="6"/>
        <path d="M24 4C24 6.20914 18.6274 8 12 8C5.37258 8 0 6.20914 0 4C0 1.79086 5.37258 0 12 0C18.6274 0 24 1.79086 24 4Z" fill="#D94D3D"/>
    </svg>
);

const BonusItemIcon = () => (
     <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-accent-2 mr-3 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M5 5a3 3 0 013-3h4a3 3 0 013 3v2a1 1 0 01-1 1H6a1 1 0 01-1-1V5zm3-1a1 1 0 00-1 1v1h6V5a1 1 0 00-1-1H8z" clipRule="evenodd" />
        <path d="M2 9.5A1.5 1.5 0 013.5 8h13A1.5 1.5 0 0118 9.5v6A1.5 1.5 0 0116.5 17h-13A1.5 1.5 0 012 15.5v-6z" />
    </svg>
);

export const Bonuses: React.FC = () => {
    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-6">
                <AnimatedSection>
                    <div className="bg-accent-1 rounded-2xl p-8 md:p-12 text-center shadow-2xl shadow-accent-1/40">
                        <h2 className="text-4xl md:text-5xl text-accent-2 font-black mb-4 uppercase flex items-center justify-center">
                           <TitleIcon /> Специальные бонусы
                        </h2>
                        <p className="text-lg md:text-xl text-secondary mb-10 max-w-3xl mx-auto">Для тех, кто успеет оплатить до повышения цены и готов начать уже сегодня!</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto text-left mb-12">
                            {bonuses.map((bonus, index) => (
                                <div key={index} className="bg-light/80 p-5 rounded-lg flex items-center shadow-sm">
                                    <BonusItemIcon />
                                    <span className="font-semibold text-accent-2 text-lg">{bonus}</span>
                                </div>
                            ))}
                        </div>
                        <CTAButton 
                            text="Забрать бонусы и место!" 
                            href="#purchase-1" 
                            size="large"
                            className="!bg-light !text-secondary focus:!ring-light/50 shadow-lg"
                         />
                    </div>
                </AnimatedSection>
            </div>
        </section>
    );
};
