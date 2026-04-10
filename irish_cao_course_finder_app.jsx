import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const COURSES = {
  science: [
    { code: "DT021", name: "Engineering", college: "TU Dublin", points: 350 },
    { code: "DN201", name: "Computer Science", college: "UCD", points: 480 },
    { code: "TR060", name: "General Science", college: "Trinity College Dublin", points: 500 }
  ],
  creative: [
    { code: "AD101", name: "Graphic Design", college: "NCAD", points: 400 },
    { code: "AD102", name: "Fine Art", college: "NCAD", points: 420 },
    { code: "DC131", name: "Media Studies", college: "DCU", points: 350 }
  ],
  people: [
    { code: "TR913", name: "Nursing", college: "Trinity College Dublin", points: 450 },
    { code: "CK101", name: "Psychology", college: "UCC", points: 430 },
    { code: "DN700", name: "Social Work", college: "UCD", points: 400 }
  ],
  business: [
    { code: "DC111", name: "Business Studies", college: "DCU", points: 420 },
    { code: "DN610", name: "Finance", college: "UCD", points: 470 },
    { code: "DT222", name: "Marketing", college: "TU Dublin", points: 360 }
  ]
};

export default function CAOApp() {
  const [step, setStep] = useState(0);
  const [scores, setScores] = useState({ science: 0, creative: 0, people: 0, business: 0 });
  const [predictedPoints, setPredictedPoints] = useState("");
  const [shortlist, setShortlist] = useState([]);

  const questions = [
    {
      question: "What subjects do you enjoy studying?",
      options: [
        { label: "Maths & Science", type: "science" },
        { label: "Creative subjects", type: "creative" },
        { label: "Languages & Humanities", type: "people" },
        { label: "Business subjects", type: "business" }
      ]
    },
    {
      question: "What kind of work do you think you will enjoy?",
      options: [
        { label: "Problem-solving & technical", type: "science" },
        { label: "Creative & expressive", type: "creative" },
        { label: "Helping people", type: "people" },
        { label: "Managing / leading", type: "business" }
      ]
    },
    {
      question: "Are you money motivated?",
      options: [
        { label: "Yes", type: "business" },
        { label: "Somewhat", type: "science" },
        { label: "Not really", type: "people" },
        { label: "Passion matters more", type: "creative" }
      ]
    },
    {
      question: "What excites you most?",
      options: [
        { label: "Building solutions", type: "science" },
        { label: "Creating/design", type: "creative" },
        { label: "Helping others", type: "people" },
        { label: "Making money/business", type: "business" }
      ]
    }
  ];

  const handleAnswer = (type) => {
    setScores({ ...scores, [type]: scores[type] + 1 });
    setStep(step + 1);
  };

  const getTopAreas = () => {
    const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
    return sorted.slice(0, 2).map(([key]) => key);
  };

  const getBand = (coursePoints) => {
    if (!predictedPoints) return "";

    const diff = coursePoints - predictedPoints;

    if (diff > 30) return "Reach";
    if (diff >= -10 && diff <= 30) return "Match";
    if (diff < -10) return "Safe";

    return "";
  };

  const getBandStyle = (band) => {
    if (band === "Reach") return "bg-red-100 text-red-700";
    if (band === "Match") return "bg-yellow-100 text-yellow-700";
    if (band === "Safe") return "bg-green-100 text-green-700";
    return "";
  };

  const getRecommendations = () => {
    const top = getTopAreas();
    let results = [];

    top.forEach((area) => {
      results = results.concat(COURSES[area]);
    });

    return results.sort((a, b) => b.points - a.points).slice(0, 5);
  };

  const addToShortlist = (course) => {
    if (!shortlist.find((c) => c.code === course.code)) {
      setShortlist([...shortlist, course]);
    }
  };

  const getExplanation = () => {
    const top = getTopAreas();

    if (top.includes("science")) return "You enjoy problem-solving and technical challenges.";
    if (top.includes("people")) return "You are motivated by helping and working with others.";
    if (top.includes("creative")) return "You are drawn to creative and expressive work.";
    if (top.includes("business")) return "You are interested in business and career success.";

    return "These courses match your interests.";
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <Card className="max-w-xl w-full shadow-xl rounded-2xl">
        <CardContent className="p-6">
          {step < questions.length ? (
            <div>
              <h2 className="text-xl font-semibold mb-6">{questions[step].question}</h2>
              <div className="grid gap-3">
                {questions[step].options.map((opt, i) => (
                  <Button key={i} onClick={() => handleAnswer(opt.type)} variant="outline" className="justify-start">
                    {opt.label}
                  </Button>
                ))}
              </div>
            </div>
          ) : (
            <div>
              <h2 className="text-xl font-semibold mb-4">Your CAO Suggestions</h2>

              <input
                type="number"
                placeholder="Enter predicted Leaving Cert points (optional)"
                value={predictedPoints}
                onChange={(e) => setPredictedPoints(Number(e.target.value))}
                className="w-full p-3 border rounded-lg mb-4"
              />

              <p className="text-sm text-gray-600 mb-4">{getExplanation()}</p>

              <ul className="space-y-3">
                {getRecommendations().map((course, i) => {
                  const band = getBand(course.points);
                  return (
                    <li key={i} className="border p-3 rounded-lg">
                      <div className="font-semibold">
                        {course.code} – {course.name}
                      </div>
                      <div className="text-sm text-gray-500">{course.college}</div>
                      <div className="text-sm text-gray-400">Points: {course.points}</div>

                      {band && (
                        <div className={`text-xs px-2 py-1 rounded mt-1 inline-block ${getBandStyle(band)}`}>
                          {band}
                        </div>
                      )}

                      <Button className="mt-2" size="sm" onClick={() => addToShortlist(course)}>
                        Add to CAO List
                      </Button>
                    </li>
                  );
                })}
              </ul>

              {shortlist.length > 0 && (
                <div className="mt-6">
                  <h3 className="font-semibold mb-2">Your CAO Shortlist</h3>
                  <ul className="text-sm space-y-1">
                    {shortlist.map((c, i) => (
                      <li key={i}>{c.code} – {c.name}</li>
                    ))}
                  </ul>
                </div>
              )}

              <Button
                className="mt-4"
                onClick={() => {
                  setStep(0);
                  setScores({ science: 0, creative: 0, people: 0, business: 0 });
                  setPredictedPoints("");
                  setShortlist([]);
                }}
              >
                Start Again
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
