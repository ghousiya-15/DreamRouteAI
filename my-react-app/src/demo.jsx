import React from "react";

function HomePage() {
    return (
        <>
            <div className="home">
                <h1 className="title">Find Your Perfect Career Path <span className="blue-txt"> with AI </span> </h1>
                <button onClick="click">Start Career Test</button>

                <div className="card-container">
                    <div className="card">
                        <h3>Skill Analysis</h3>
                        <p>Analyze your interests, strengths and personality using AI technology</p>
                    </div>

                    <div className="card">
                        <h3>Career Recommondation</h3>
                        <p>Get personalized career suggestions like Software engineer, Data Scientist or Designer</p>
                    </div>

                    <div className="card">
                        <h3>Learning Roadmap</h3>
                        <p>Receive a step-by-step learning roadmap to achieve your dream career</p>
                    </div>
                </div>
            </div>
        </>
    )
}
export default HomePage;