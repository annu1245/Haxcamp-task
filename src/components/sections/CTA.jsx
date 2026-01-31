import React from "react";

const CTA = () => {
    return (
        <section className="py-20 bg-gray-50">
            <div className="max-w-4xl mx-auto text-center px-6">
                <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
                <p className="mb-8">Join thousands of teams building better products today.</p>
                <button className="bg-black text-white hover:bg-gray-800 px-6 py-3 rounded-md font-medium transition duration-200">
                    Start Free Trial
                </button>
            </div>
        </section>  
    );
};

export default CTA;
