import React from 'react';
import { AnimatedSection } from './AnimatedSection';

const testimonials = [
    { id: 1, before: 'https://images.unsplash.com/photo-1555952494-035d8a688828?w=500', after: 'https://images.unsplash.com/photo-1548690312-e3b511d48a04?w=500', quote: "Это лучшее, что случалось со мной! Я не только похудела, но и обрела уверенность в себе. Спасибо, Наталья!", name: "Екатерина" },
    { id: 2, before: 'https://images.unsplash.com/photo-1594882645126-14020914d58d?w=500', after: 'https://images.unsplash.com/photo-1581009137052-c0b2490a0b80?w=500', quote: "Никогда не думала, что в 45 лет смогу так выглядеть. Марафон изменил мою жизнь, я полна энергии!", name: "Марина" },
    { id: 3, before: 'https://images.unsplash.com/photo-1576678927484-cc907957088c?w=500', after: 'https://images.unsplash.com/photo-1605296867304-46d5465a13f1?w=500', quote: "Программа просто супер! Тренировки и питание - все понятно и доступно. А поддержка в чате - бесценна.", name: "Ольга" },
];

export const Testimonials: React.FC = () => {
    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-6">
                <AnimatedSection>
                    <h2 className="text-4xl md:text-5xl font-black text-text-primary text-center mb-16 uppercase">Отзывы участниц</h2>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {testimonials.map(t => (
                            <div key={t.id} className="bg-background rounded-xl overflow-hidden shadow-lg border border-gray-100">
                                <div className="flex">
                                    <div className="w-1/2 relative">
                                        <img src={t.before} alt="До" className="aspect-[3/4] object-cover h-full w-full" />
                                        <span className="absolute top-2 left-2 bg-black/50 text-white text-xs font-bold px-2 py-1 rounded">ДО</span>
                                    </div>
                                    <div className="w-1/2 relative">
                                        <img src={t.after} alt="После" className="aspect-[3/4] object-cover h-full w-full" />
                                        <span className="absolute top-2 left-2 bg-primary text-white text-xs font-bold px-2 py-1 rounded">ПОСЛЕ</span>
                                    </div>
                                </div>
                                <div className="p-6">
                                    <p className="text-text-secondary italic mb-4">"{t.quote}"</p>
                                    <p className="text-right text-primary font-bold">- {t.name}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </AnimatedSection>
            </div>
        </section>
    );
};