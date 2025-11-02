
import React from 'react';
import { GiftIcon, UsersIcon, MegaphoneIcon } from './Icons';

const cardActivities = [
    { icon: <GiftIcon className="w-8 h-8 mx-auto mb-4 text-[#e5987e]" />, title: 'Student Convener', description: 'National Workshop 2025: One Nation One Election' },
    { icon: <UsersIcon className="w-8 h-8 mx-auto mb-4 text-[#e5987e]" />, title: 'Core Team Member', description: 'Law Fest Vidhirasa, Institute of Law, KUK 2024' },
    { icon: <MegaphoneIcon className="w-8 h-8 mx-auto mb-4 text-[#e5987e]" />, title: 'Co-Coordinator', description: '5-Day Legal Aid Camp 2025' },
];

const listActivities = [
    'Student Member - 9th International Gita Conference, December 2024',
    'Co-convener - Pro Bono Club Launch, Institute of Law',
    'Participant - ROSTRUM 2025, Institute of Law',
];

const Activities: React.FC = () => {
    return (
        <section id="activities" className="py-20 bg-black/10">
            <div className="container mx-auto px-6">
                <h2 className="text-5xl font-serif font-bold text-center mb-12">Leadership & Co-Curricular Activities</h2>
                <div className="grid md:grid-cols-3 gap-8 text-center">
                    {cardActivities.map((activity, index) => (
                        <div key={index} className="bg-[#1a2e2e]/50 p-8 rounded-sm">
                            {activity.icon}
                            <h3 className="text-xl font-serif font-semibold">{activity.title}</h3>
                            <p className="text-[#f3e9d2]/80 mt-1">{activity.description}</p>
                        </div>
                    ))}
                </div>
                <div className="grid md:grid-cols-3 gap-8 mt-12">
                    {listActivities.map((activity, index) => (
                        <div key={index} className="flex items-center">
                            <span className="text-[#e5987e] mr-3 text-xl">&#8226;</span>
                            <p className="text-[#f3e9d2]/90">{activity}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Activities;
