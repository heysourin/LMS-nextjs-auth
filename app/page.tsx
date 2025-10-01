import CompanionCard from "@/components/CompanionCard";
import CompanionsList from "@/components/CompanionsList";
import CTA from "@/components/CTA";
import React from "react";

const Page = () => {
  return (
    <div className="justify-center mx-72 my-5">
      <h1 className="text-2xl font-bold mb-6">Popular Companions</h1>

      <section className="home-section   justify-center">
        <CompanionCard
          id="123"
          name="Neura the Brainy Explorer"
          topic="Neural Network of the Brain"
          subject="Science"
          duration={45}
          color="#ffda6e"
        />
        <CompanionCard
          id="123"
          name="Countsy the Number Wizard"
          topic="Derivatives & Integrals"
          subject="Maths"
          duration={30}
          color="#e5d0ff"
        />
        <CompanionCard
          id="123"
          name="Verba the Vocabulary Builder"
          topic="Language"
          subject="English Literature"
          duration={30}
          color="#abcfff"
        />
      </section>

      <section className="home-section my-5">
        <CompanionsList />
        <CTA />
      </section>
    </div>
  );
};

export default Page;
