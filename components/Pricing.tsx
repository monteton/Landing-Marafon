import React from 'react';
import { CTAButton } from './CTAButton';

export const Pricing: React.FC = () => {
    return (
        <div className="max-w-5xl mx-auto">
            <div className="text-center mb-10">
                <p className="text-2xl md:text-4xl font-black text-text-primary">
                    ☑️ Специальная цена сейчас: <span className="text-accent-3">4490 ₽</span> <span className="text-text-secondary/70 line-through font-normal text-2xl">вместо 5490 ₽</span>.
                </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10 text-center">
                {/* Prepayment Option */}
                <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 flex flex-col justify-between transform hover:scale-105 transition-transform duration-300">
                    <div>
                        <h3 className="text-2xl font-bold text-text-primary uppercase">Участвовать по предоплате и забрать бонусы</h3>
                        <p className="text-5xl font-black text-text-primary my-4">1000<span className="text-3xl"> рублей</span></p>
                        <p className="text-text-secondary mb-6">Забронируй место и все бонусы, а остаток внеси до начала марафона.</p>
                    </div>
                    <CTAButton 
                        text="Внести предоплату" 
                        href="#payment"
                        variant="secondary"
                        className="mt-6"
                    />
                </div>
                {/* Full Payment Option */}
                <div className="relative bg-secondary text-white border-2 border-primary rounded-2xl p-8 flex flex-col justify-between transform hover:scale-105 transition-transform duration-300 ring-4 ring-primary/50 shadow-2xl shadow-secondary/30">
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white font-bold uppercase px-4 py-1 rounded-full text-sm">
                        Максимум выгоды
                    </div>
                    <div>
                        <h3 className="text-2xl font-bold text-white uppercase">Оплатить полностью и забрать бонусы</h3>
                        <p className="text-5xl font-black text-accent-1 my-4">4490<span className="text-3xl"> рублей</span></p>
                        <p className="text-light/80 mb-6">Получи моментальный доступ ко всем бонусам и чату участниц!</p>
                    </div>
                    <CTAButton 
                        text="Оплатить полностью"
                        href="#payment"
                        variant="primary"
                        className="mt-6"
                    />
                </div>
            </div>
            <p className="mt-8 text-center text-text-secondary/80 text-lg">👉 Жми «Участвовать» и начни свой путь к себе!</p>
        </div>
    );
};
