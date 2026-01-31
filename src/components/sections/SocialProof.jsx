import { testimonials } from "../../data/landingData";

const SocialProof = () => {
    return (
        <div>
            <section className="py-24">
                <div className="max-w-6xl mx-auto px-6">
                    <h2 className="text-3xl font-bold text-center mb-12">Trusted by Professionals</h2>

                    <div className="grid grid-cols-2 gap-8">
                        {testimonials.map((item, index) => (
                            <div key={index} className="border p-6 rounded-lg hover:shadow-md transition">
                                <p className="italic mb-4">"{item.quote}"</p>
                                <h4 className="font-semibold">{item.name}</h4>
                                <span className="text-sm text-gray-500">{item.role}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default SocialProof;
