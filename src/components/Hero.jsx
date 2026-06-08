function Hero() {
    return (
        <section className="hero">
            <div className="hero-content">
                <span className="hero-badge">🚀 Trusted by 500+ Businesses</span>

                <h1>
                    Grow Your Business
                    <span> Faster Than Ever</span>
                </h1>

                <p>
                    We create modern websites, powerful marketing campaigns, and digital
                    strategies that help businesses attract more customers and increase
                    revenue.
                </p>

                <div className="hero-buttons">
                    <button className="primary-btn">Get Started</button>
                    <button className="secondary-btn">View Services</button>
                </div>

                <div className="hero-stats">

                    <div>
                        <h2>500+</h2>
                        <p>Projects</p>
                    </div>

                    <div>
                        <h2>98%</h2>
                        <p>Satisfaction</p>
                    </div>

                    <div>
                        <h2>24/7</h2>
                        <p>Support</p>
                    </div>
                </div>
            </div>
            <div className="hero-image">
                <img src="/dashboard.png" alt="Dashboard Preview" />
            </div>
        </section>
    );
}

export default Hero;
