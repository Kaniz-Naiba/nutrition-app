"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

// Typing effect hook
function TypingText({ texts, speed = 150 }) {
  const [displayedText, setDisplayedText] = useState("");
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [blink, setBlink] = useState(true);

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (subIndex < texts[index].length) {
        setDisplayedText((prev) => prev + texts[index][subIndex]);
        setSubIndex(subIndex + 1);
      } else {
        setTimeout(() => {
          setDisplayedText("");
          setSubIndex(0);
          setIndex((index + 1) % texts.length);
        }, 1500);
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [subIndex, index, texts, speed]);

  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setBlink((b) => !b);
    }, 500);
    return () => clearInterval(blinkInterval);
  }, []);

  return (
    <h1 className="text-4xl md:text-6xl font-bold text-green-700 text-center">
      {displayedText}
      <span className={`${blink ? "opacity-100" : "opacity-0"} inline-block`}>|</span>
    </h1>
  );
}

export default function HomePage() {
  const features = [
    {
      icon: "📊",
      title: "Nutrition Tracking",
      description: "Track calories, macros, and nutrients to stay on top of your health.",
    },
    {
      icon: "🍽️",
      title: "Personalized Recipes",
      description: "Get meal recommendations tailored to your preferences.",
    },
    {
      icon: "❤️",
      title: "Favorites & Insights",
      description: "Save favorite meals and see progress insights over time.",
    },
  ];

  const howItWorks = [
    {
      step: 1,
      title: "Search Foods",
      description: "Find nutrition facts for thousands of foods easily.",
    },
    {
      step: 2,
      title: "Track Daily Intake",
      description: "Log your meals and monitor calories & macros.",
    },
    {
      step: 3,
      title: "Get Insights",
      description: "See progress, trends, and personalized recommendations.",
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-green-100 py-20 px-6 flex flex-col items-center text-center">
        <TypingText
          texts={[
            "Welcome to NIWA 🍎",
            "Track your nutrition effortlessly!",
            "Discover healthy recipes & insights ❤️",
          ]}
        />
        <p className="mt-6 text-lg max-w-2xl text-gray-800">
          Your personal companion for nutrition tracking, meal planning, and health insights.
        </p>
        <div className="mt-6 flex gap-4 flex-wrap justify-center">
          <Link
            href="/tracker"
            className="bg-green-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-800 transition"
          >
            Start Tracking
          </Link>
          <Link
            href="/recipes"
            className="bg-yellow-400 text-green-900 px-6 py-3 rounded-lg font-semibold hover:bg-yellow-300 transition"
          >
            View Recipes
          </Link>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 px-6 bg-white text-center max-w-5xl mx-auto">
        <h2 className="text-3xl text-green-900 font-bold mb-6">About NIWA</h2>
        <p className="text-gray-700 text-lg leading-relaxed">
          NIWA provides accurate, up-to-date nutritional information for foods,
          personalized meal recommendations, and tools to track your diet. Whether
          you're a casual user, nutritionist, or researcher, NIWA helps you make
          informed decisions for better health.
        </p>
      </section>

      {/* Features Section */}
      <section className="py-16 px-6 bg-gray-100 text-center">
        <h2 className="text-3xl font-bold mb-10 text-green-900">Features</h2>
        <div className="grid gap-8 md:grid-cols-3 max-w-6xl mx-auto">
          {features.map((feat, idx) => (
            <div
              key={idx}
              className="bg-white shadow-lg p-6 rounded-xl hover:scale-105 transition-transform"
            >
              <h3 className="text-xl text-amber-300 font-semibold mb-2">{feat.icon} {feat.title}</h3>
              <p className="text-gray-700">{feat.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 px-6 bg-green-50 text-center">
        <h2 className="text-3xl font-bold mb-10 text-green-900">How It Works</h2>
        <div className="grid gap-8 md:grid-cols-3 max-w-6xl mx-auto">
          {howItWorks.map((step) => (
            <div
              key={step.step}
              className="bg-white p-6 rounded-xl shadow-lg hover:scale-105 transition-transform"
            >
              <div className="text-green-700 font-bold text-2xl mb-2">{step.step}</div>
              <h3 className="text-xl text-amber-300 font-semibold mb-2">{step.title}</h3>
              <p className="text-gray-700">{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Call-to-Action Section */}
      <section className="bg-green-700 text-white text-center py-16 px-6">
        <h2 className="text-3xl font-bold">Start Your Healthy Journey Today!</h2>
        <p className="mt-4 max-w-xl mx-auto text-green-100">
          Join NIWA and take control of your nutrition with smart tracking and meal planning.
        </p>
        <Link
          href="/auth/register"
          className="mt-6 inline-block bg-yellow-400 text-green-900 px-6 py-2 rounded-lg font-semibold hover:bg-yellow-300 transition"
        >
          Sign Up Now
        </Link>
      </section>
    </div>
  );
}
