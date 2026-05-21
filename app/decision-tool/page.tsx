"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

interface Option {
  id: number;
  name: string;
  pros: string[];
  cons: string[];
  score: number;
}

type ToolType = "main" | "yesno" | "spinner" | "random" | "advanced";

export default function DecisionToolPage() {
  const [activeTool, setActiveTool] = useState<ToolType>("main");
  const [decisionTitle, setDecisionTitle] = useState("");
  const [options, setOptions] = useState<Option[]>([
    { id: 1, name: "", pros: [""], cons: [""], score: 0 },
  ]);

  // Yes/No Tool State
  const [yesNoQuestion, setYesNoQuestion] = useState("");
  const [yesNoResult, setYesNoResult] = useState<string | null>(null);
  const [isDiceRolling, setIsDiceRolling] = useState(false);
  const [diceRotation, setDiceRotation] = useState(0);

  // Spinner Tool State
  const [spinnerOptions, setSpinnerOptions] = useState<string[]>(["Pizza 🍕", "Burger 🍔", "Pasta 🍝", "Sushi 🍣"]);
  const [spinnerResult, setSpinnerResult] = useState<string | null>(null);
  const [isSpinning, setIsSpinning] = useState(false);
  const [wheelRotation, setWheelRotation] = useState(0);

  // Random Picker State
  const [randomOptions, setRandomOptions] = useState<string[]>(["Choice 1", "Choice 2", "Choice 3"]);
  const [randomResult, setRandomResult] = useState<string | null>(null);
  const [isShuffling, setIsShuffling] = useState(false);

  const addOption = () => {
    const newOption: Option = {
      id: Date.now(),
      name: "",
      pros: [""],
      cons: [""],
      score: 0,
    };
    setOptions([...options, newOption]);
  };

  const removeOption = (id: number) => {
    if (options.length > 1) {
      setOptions(options.filter((opt) => opt.id !== id));
    }
  };

  const updateOptionName = (id: number, name: string) => {
    setOptions(options.map((opt) => (opt.id === id ? { ...opt, name } : opt)));
  };

  const addPro = (id: number) => {
    setOptions(
      options.map((opt) =>
        opt.id === id ? { ...opt, pros: [...opt.pros, ""] } : opt
      )
    );
  };

  const addCon = (id: number) => {
    setOptions(
      options.map((opt) =>
        opt.id === id ? { ...opt, cons: [...opt.cons, ""] } : opt
      )
    );
  };

  const updatePro = (id: number, index: number, value: string) => {
    setOptions(
      options.map((opt) =>
        opt.id === id
          ? { ...opt, pros: opt.pros.map((p, i) => (i === index ? value : p)) }
          : opt
      )
    );
  };

  const updateCon = (id: number, index: number, value: string) => {
    setOptions(
      options.map((opt) =>
        opt.id === id
          ? { ...opt, cons: opt.cons.map((c, i) => (i === index ? value : c)) }
          : opt
      )
    );
  };

  // Yes/No Tool Functions with Dice Animation
  const handleYesNo = () => {
    setIsDiceRolling(true);
    setYesNoResult(null);
    
    // Animate dice rolling
    let rotations = 0;
    const rollInterval = setInterval(() => {
      rotations += 90;
      setDiceRotation(rotations);
    }, 100);

    setTimeout(() => {
      clearInterval(rollInterval);
      const result = Math.random() > 0.5 ? "YES! ✅" : "NO! ❌";
      setYesNoResult(result);
      setIsDiceRolling(false);
      setDiceRotation(0);
    }, 2000);
  };

  // Spinner Tool Functions with Perfect Wheel Animation
  const handleSpin = () => {
    if (isSpinning) return; // Prevent multiple spins
    
    const validOptions = spinnerOptions.filter(opt => opt.trim());
    if (validOptions.length < 2) {
      alert("Please add at least 2 options!");
      return;
    }
    
    setIsSpinning(true);
    setSpinnerResult(null);
    
    // Calculate random winner
    const randomIndex = Math.floor(Math.random() * validOptions.length);
    const degreesPerOption = 360 / validOptions.length;
    
    // Calculate target angle (pointing to top where arrow is)
    // We want the winner to stop at the top (0 degrees)
    const targetAngle = 360 - (randomIndex * degreesPerOption) - (degreesPerOption / 2);
    
    // Add multiple full rotations for dramatic effect (6-8 spins)
    const fullRotations = 6 + Math.floor(Math.random() * 3);
    const totalRotation = wheelRotation + (fullRotations * 360) + targetAngle;
    
    setWheelRotation(totalRotation);
    
    // Show result after animation completes
    setTimeout(() => {
      setSpinnerResult(validOptions[randomIndex]);
      setIsSpinning(false);
    }, 4000); // 4 seconds for smooth animation
  };

  const addSpinnerOption = () => {
    setSpinnerOptions([...spinnerOptions, `Option ${spinnerOptions.length + 1}`]);
  };

  const updateSpinnerOption = (index: number, value: string) => {
    const newOptions = [...spinnerOptions];
    newOptions[index] = value;
    setSpinnerOptions(newOptions);
  };

  const removeSpinnerOption = (index: number) => {
    if (spinnerOptions.length > 2) {
      setSpinnerOptions(spinnerOptions.filter((_, i) => i !== index));
    }
  };

  // Random Picker Functions with Shuffle Animation
  const handleRandomPick = () => {
    const validOptions = randomOptions.filter(opt => opt.trim());
    if (validOptions.length < 2) {
      alert("Please add at least 2 options!");
      return;
    }
    
    setIsShuffling(true);
    setRandomResult(null);
    
    // Shuffle animation
    let shuffleCount = 0;
    const shuffleInterval = setInterval(() => {
      const tempIndex = Math.floor(Math.random() * validOptions.length);
      setRandomResult(validOptions[tempIndex]);
      shuffleCount++;
      
      if (shuffleCount >= 10) {
        clearInterval(shuffleInterval);
        const finalIndex = Math.floor(Math.random() * validOptions.length);
        setRandomResult(validOptions[finalIndex]);
        setIsShuffling(false);
      }
    }, 150);
  };

  const addRandomOption = () => {
    setRandomOptions([...randomOptions, `Choice ${randomOptions.length + 1}`]);
  };

  const updateRandomOption = (index: number, value: string) => {
    const newOptions = [...randomOptions];
    newOptions[index] = value;
    setRandomOptions(newOptions);
  };

  const removeRandomOption = (index: number) => {
    if (randomOptions.length > 2) {
      setRandomOptions(randomOptions.filter((_, i) => i !== index));
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Decision Making Tools
          </h1>
          <p className="text-xl text-gray-600 mb-6">
            Quick tools for everyday decisions - Save your precious time!
          </p>
        </div>

        {/* Tool Selection Tabs */}
        <div className="flex flex-wrap gap-3 justify-center mb-8">
          <button
            onClick={() => setActiveTool("yesno")}
            className={`px-6 py-3 rounded-lg font-semibold transition ${
              activeTool === "yesno"
                ? "bg-primary-600 text-white"
                : "bg-white text-gray-700 border-2 border-gray-300 hover:border-primary-500"
            }`}
          >
            🎲 Yes or No
          </button>
          <button
            onClick={() => setActiveTool("spinner")}
            className={`px-6 py-3 rounded-lg font-semibold transition ${
              activeTool === "spinner"
                ? "bg-primary-600 text-white"
                : "bg-white text-gray-700 border-2 border-gray-300 hover:border-primary-500"
            }`}
          >
            🎡 Spin Wheel
          </button>
          <button
            onClick={() => setActiveTool("random")}
            className={`px-6 py-3 rounded-lg font-semibold transition ${
              activeTool === "random"
                ? "bg-primary-600 text-white"
                : "bg-white text-gray-700 border-2 border-gray-300 hover:border-primary-500"
            }`}
          >
            🎯 Random Picker
          </button>
          <button
            onClick={() => setActiveTool("main")}
            className={`px-6 py-3 rounded-lg font-semibold transition ${
              activeTool === "main"
                ? "bg-primary-600 text-white"
                : "bg-white text-gray-700 border-2 border-gray-300 hover:border-primary-500"
            }`}
          >
            📊 Pros & Cons
          </button>
          <button
            onClick={() => setActiveTool("advanced")}
            className={`px-6 py-3 rounded-lg font-semibold transition ${
              activeTool === "advanced"
                ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white"
                : "bg-white text-gray-700 border-2 border-purple-300 hover:border-purple-500"
            }`}
          >
            💼 Advanced Decisions
          </button>
        </div>

        {/* Yes/No Tool with Dice Animation */}
        {activeTool === "yesno" && (
          <div className="max-w-2xl mx-auto">
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg shadow-2xl p-8 text-center">
              <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                🎲 Yes or No Decision
              </h2>
              <p className="text-gray-600 mb-6">
                Can't decide? Roll the dice and let fate choose for you!
              </p>
              
              <input
                type="text"
                value={yesNoQuestion}
                onChange={(e) => setYesNoQuestion(e.target.value)}
                placeholder="What's your question? (e.g., Should I go out today?)"
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg mb-6 text-lg focus:border-primary-500 focus:outline-none shadow-sm"
              />

              {/* Animated Dice */}
              <div className="mb-6 flex justify-center">
                <div 
                  className={`w-24 h-24 bg-gradient-to-br from-red-500 to-pink-500 rounded-xl shadow-2xl flex items-center justify-center text-white text-5xl transition-transform duration-100 ${
                    isDiceRolling ? 'animate-spin' : ''
                  }`}
                  style={{ transform: `rotate(${diceRotation}deg)` }}
                >
                  🎲
                </div>
              </div>

              <button
                onClick={handleYesNo}
                disabled={isDiceRolling}
                className={`px-12 py-4 rounded-lg text-xl font-bold transition transform shadow-lg ${
                  isDiceRolling
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-gradient-to-r from-green-500 to-blue-500 text-white hover:from-green-600 hover:to-blue-600 hover:scale-105 hover:shadow-xl"
                }`}
              >
                {isDiceRolling ? "🎲 Rolling..." : "🎲 Roll the Dice!"}
              </button>

              {yesNoResult && !isDiceRolling && (
                <div className="mt-8 p-8 bg-white rounded-xl shadow-xl animate-bounce border-4 border-primary-200">
                  <div className="text-6xl mb-3">
                    {yesNoResult.includes("YES") ? "✅" : "❌"}
                  </div>
                  <p className="text-5xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                    {yesNoResult}
                  </p>
                </div>
              )}

              <div className="mt-8 p-4 bg-white/50 rounded-lg backdrop-blur-sm">
                <p className="text-sm text-gray-600">
                  💡 <strong>Perfect for:</strong> What to eat, what to wear, should I go out, quick yes/no choices
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Spinner Tool with Interactive Wheel */}
        {activeTool === "spinner" && (
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg shadow-2xl p-8">
              <h2 className="text-3xl font-bold mb-4 text-center bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                🎡 Decision Spinner Wheel
              </h2>
              <p className="text-gray-600 mb-4 text-center text-lg">
                {isSpinning ? "🎡 Spinning..." : "👆 Tap the wheel to spin!"}
              </p>

              {/* Spinning Wheel Visual - CLICKABLE */}
              <div className="mb-8 flex justify-center items-center relative">
                {/* Pointer Arrow */}
                <div className="absolute top-0 z-30 transform -translate-y-6 animate-bounce">
                  <div className="w-0 h-0 border-l-[25px] border-l-transparent border-r-[25px] border-r-transparent border-t-[40px] border-t-red-600 drop-shadow-2xl filter"></div>
                </div>
                
                {/* Interactive Wheel Container */}
                <div 
                  onClick={handleSpin}
                  className={`relative ${isSpinning ? 'cursor-wait' : 'cursor-pointer'} group`}
                >
                  {/* Outer Glow Ring */}
                  <div className={`absolute inset-0 rounded-full ${isSpinning ? 'animate-pulse-glow' : 'group-hover:animate-pulse-glow'}`}></div>
                  
                  {/* Wheel */}
                  <div 
                    className="w-96 h-96 rounded-full shadow-2xl relative overflow-hidden border-[12px] border-white transition-all duration-300 group-hover:scale-105"
                    style={{ 
                      transform: `rotate(${wheelRotation}deg)`,
                      transition: isSpinning ? 'transform 4s cubic-bezier(0.17, 0.67, 0.12, 0.99)' : 'transform 0.3s ease',
                      background: `conic-gradient(${
                        spinnerOptions.filter(opt => opt.trim()).map((_, i, arr) => {
                          const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E2'];
                          const start = (i / arr.length) * 100;
                          const end = ((i + 1) / arr.length) * 100;
                          return `${colors[i % colors.length]} ${start}% ${end}%`;
                        }).join(', ')
                      })`
                    }}
                  >
                    {/* Wheel Segments with Text */}
                    {spinnerOptions.filter(opt => opt.trim()).map((option, index, arr) => {
                      const angle = (360 / arr.length) * index;
                      return (
                        <div
                          key={index}
                          className="absolute w-full h-full flex items-center justify-center pointer-events-none"
                          style={{
                            transform: `rotate(${angle + (180 / arr.length)}deg)`,
                            transformOrigin: 'center'
                          }}
                        >
                          <div className="absolute top-12 text-white font-bold text-base drop-shadow-lg">
                            {option.length > 12 ? option.substring(0, 10) + '...' : option}
                          </div>
                        </div>
                      );
                    })}

                    {/* Decorative Dots */}
                    {[...Array(spinnerOptions.filter(opt => opt.trim()).length)].map((_, i) => {
                      const angle = (360 / spinnerOptions.filter(opt => opt.trim()).length) * i;
                      return (
                        <div
                          key={i}
                          className="absolute w-3 h-3 bg-white rounded-full shadow-lg"
                          style={{
                            top: '10px',
                            left: '50%',
                            transform: `rotate(${angle}deg) translateY(180px)`,
                            transformOrigin: '0 0'
                          }}
                        />
                      );
                    })}
                  </div>
                  
                  {/* Center Circle - Tap Here */}
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full shadow-2xl border-4 border-white flex flex-col items-center justify-center text-white z-20 group-hover:scale-110 transition-transform">
                    <div className="text-3xl mb-1">{isSpinning ? "🎡" : "👆"}</div>
                    <div className="text-xs font-bold">{isSpinning ? "..." : "TAP"}</div>
                  </div>

                  {/* Hover Hint */}
                  {!isSpinning && (
                    <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="bg-purple-600 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg whitespace-nowrap">
                        Click to Spin! 🎡
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Result Display */}
              {spinnerResult && !isSpinning && (
                <div className="mb-8 p-8 bg-white rounded-xl shadow-xl text-center border-4 border-yellow-400 animate-bounce-in">
                  <div className="text-7xl mb-4 animate-bounce">🎉</div>
                  <p className="text-2xl font-bold text-gray-700 mb-3">Winner Winner!</p>
                  <p className="text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
                    {spinnerResult}
                  </p>
                  <button
                    onClick={handleSpin}
                    className="mt-4 bg-gradient-to-r from-green-500 to-teal-500 text-white px-8 py-3 rounded-full font-bold hover:from-green-600 hover:to-teal-600 transition transform hover:scale-105 shadow-lg"
                  >
                    🔄 Spin Again!
                  </button>
                </div>
              )}

              {/* Options Input */}
              <div className="bg-white rounded-lg p-6 shadow-lg">
                <h3 className="text-xl font-bold mb-4 text-gray-800">Your Options:</h3>
                <div className="space-y-3 mb-4">
                  {spinnerOptions.map((option, index) => (
                    <div key={index} className="flex gap-2 items-center">
                      <div className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-md"
                        style={{ 
                          background: ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E2'][index % 8]
                        }}
                      >
                        {index + 1}
                      </div>
                      <input
                        type="text"
                        value={option}
                        onChange={(e) => updateSpinnerOption(index, e.target.value)}
                        placeholder={`Option ${index + 1}`}
                        className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none shadow-sm text-lg"
                        disabled={isSpinning}
                      />
                      {spinnerOptions.length > 2 && (
                        <button
                          onClick={() => removeSpinnerOption(index)}
                          disabled={isSpinning}
                          className="px-4 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 disabled:bg-gray-400 transition shadow-md"
                        >
                          ✕
                        </button>
                      )}
                    </div>
                  ))}
                </div>

                <button
                  onClick={addSpinnerOption}
                  disabled={isSpinning || spinnerOptions.length >= 8}
                  className="w-full px-4 py-3 border-2 border-dashed border-purple-400 text-purple-600 rounded-lg hover:bg-purple-50 transition disabled:opacity-50 font-semibold"
                >
                  + Add Option {spinnerOptions.length >= 8 && "(Max 8)"}
                </button>
              </div>

              <div className="mt-6 p-4 bg-white/50 rounded-lg backdrop-blur-sm">
                <p className="text-sm text-gray-600 text-center">
                  💡 <strong>Perfect for:</strong> What to eat (kya khaye), which game to play (kya khele), where to go, what to watch
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Random Picker Tool with Shuffle Animation */}
        {activeTool === "random" && (
          <div className="max-w-2xl mx-auto">
            <div className="bg-gradient-to-br from-green-50 to-teal-50 rounded-lg shadow-2xl p-8">
              <h2 className="text-3xl font-bold mb-4 text-center bg-gradient-to-r from-green-600 to-teal-600 bg-clip-text text-transparent">
                🎯 Random Picker
              </h2>
              <p className="text-gray-600 mb-6 text-center">
                Add multiple choices and pick one randomly. Fast, fair, and fun!
              </p>

              <div className="space-y-3 mb-6">
                {randomOptions.map((option, index) => (
                  <div 
                    key={index} 
                    className={`flex gap-2 transition-all duration-300 ${
                      isShuffling && randomResult === option ? 'scale-105 bg-yellow-100 rounded-lg p-1' : ''
                    }`}
                  >
                    <span className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-green-400 to-teal-400 text-white font-bold rounded-lg shadow-md">
                      {index + 1}
                    </span>
                    <input
                      type="text"
                      value={option}
                      onChange={(e) => updateRandomOption(index, e.target.value)}
                      placeholder={`Choice ${index + 1}`}
                      disabled={isShuffling}
                      className="flex-1 px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-teal-500 focus:outline-none shadow-sm disabled:bg-gray-100"
                    />
                    {randomOptions.length > 2 && (
                      <button
                        onClick={() => removeRandomOption(index)}
                        disabled={isShuffling}
                        className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 disabled:bg-gray-400 transition"
                      >
                        ✕
                      </button>
                    )}
                  </div>
                ))}
              </div>

              <button
                onClick={addRandomOption}
                disabled={isShuffling}
                className="w-full mb-6 px-4 py-2 border-2 border-dashed border-teal-400 text-teal-600 rounded-lg hover:bg-teal-50 transition disabled:opacity-50"
              >
                + Add Choice
              </button>

              <button
                onClick={handleRandomPick}
                disabled={isShuffling}
                className={`w-full py-4 rounded-lg text-xl font-bold transition transform shadow-lg ${
                  isShuffling
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-gradient-to-r from-green-500 to-teal-500 text-white hover:from-green-600 hover:to-teal-600 hover:scale-105 hover:shadow-xl"
                }`}
              >
                {isShuffling ? "🔄 Shuffling..." : "🎯 Pick Random Choice"}
              </button>

              {randomResult && !isShuffling && (
                <div className="mt-8 p-8 bg-white rounded-xl shadow-xl text-center border-4 border-green-300 animate-bounce">
                  <div className="text-6xl mb-3">✨</div>
                  <p className="text-2xl font-bold text-gray-700 mb-2">Selected!</p>
                  <p className="text-4xl font-bold bg-gradient-to-r from-green-600 to-teal-600 bg-clip-text text-transparent">
                    {randomResult}
                  </p>
                </div>
              )}

              <div className="mt-8 p-4 bg-white/50 rounded-lg backdrop-blur-sm">
                <p className="text-sm text-gray-600 text-center">
                  💡 <strong>Perfect for:</strong> Quick picks, fair selection, breaking ties, group decisions
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Advanced Decisions */}
        {activeTool === "advanced" && (
          <div className="max-w-3xl mx-auto">
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg shadow-lg p-8">
              <h2 className="text-3xl font-bold mb-4 text-center text-purple-800">
                💼 Advanced Decision Consultation
              </h2>
              <p className="text-gray-700 mb-6 text-center text-lg">
                For complex decisions like career changes, financial planning, or investments - 
                we provide personalized guidance!
              </p>

              <div className="bg-white rounded-lg p-6 mb-6">
                <h3 className="text-xl font-semibold mb-4">📋 We Help With:</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="flex items-start">
                    <span className="text-2xl mr-3">💼</span>
                    <div>
                      <h4 className="font-semibold">Career Decisions</h4>
                      <p className="text-sm text-gray-600">Job changes, career transitions, promotions</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <span className="text-2xl mr-3">💰</span>
                    <div>
                      <h4 className="font-semibold">Financial Planning</h4>
                      <p className="text-sm text-gray-600">Investments, savings, major purchases</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <span className="text-2xl mr-3">🎓</span>
                    <div>
                      <h4 className="font-semibold">Education Choices</h4>
                      <p className="text-sm text-gray-600">Courses, degrees, skill development</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <span className="text-2xl mr-3">🏠</span>
                    <div>
                      <h4 className="font-semibold">Life Changes</h4>
                      <p className="text-sm text-gray-600">Relocation, major life decisions</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 mb-6">
                <h3 className="text-xl font-semibold mb-4">⚡ How It Works:</h3>
                <ol className="space-y-3">
                  <li className="flex items-start">
                    <span className="flex items-center justify-center w-8 h-8 bg-purple-600 text-white rounded-full mr-3 flex-shrink-0">1</span>
                    <p><strong>Email us</strong> your decision details at <a href="mailto:decisions@decisionhelper.com" className="text-purple-600 underline">decisions@decisionhelper.com</a></p>
                  </li>
                  <li className="flex items-start">
                    <span className="flex items-center justify-center w-8 h-8 bg-purple-600 text-white rounded-full mr-3 flex-shrink-0">2</span>
                    <p><strong>We analyze</strong> your situation with expert frameworks</p>
                  </li>
                  <li className="flex items-start">
                    <span className="flex items-center justify-center w-8 h-8 bg-purple-600 text-white rounded-full mr-3 flex-shrink-0">3</span>
                    <p><strong>Get response</strong> within 24-48 hours with personalized guidance</p>
                  </li>
                </ol>
              </div>

              <div className="text-center">
                <a
                  href="mailto:decisions@decisionhelper.com?subject=Advanced Decision Consultation Request"
                  className="inline-block bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-lg text-lg font-bold hover:from-purple-700 hover:to-pink-700 transition transform hover:scale-105"
                >
                  📧 Email Us Your Decision
                </a>
                <p className="mt-4 text-sm text-gray-600">
                  Or contact us at: <Link href="/contact" className="text-purple-600 underline">Contact Page</Link>
                </p>
              </div>

              <div className="mt-6 p-4 bg-yellow-50 border-l-4 border-yellow-400 rounded">
                <p className="text-sm text-gray-700">
                  <strong>💡 Tip:</strong> Include as much detail as possible about your situation, 
                  options, and concerns for the best guidance.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Pros & Cons Tool (Original) */}
        {activeTool === "main" && (
          <div>

          <div className="mb-8">
            <h2 className="text-3xl font-bold mb-4 text-center">📊 Pros & Cons Analyzer</h2>
            <p className="text-gray-600 mb-6 text-center">
              Compare multiple options with detailed pros and cons analysis
            </p>
          </div>

          {/* Decision Title */}
          <div className="mb-8">
            <label className="block text-lg font-semibold mb-2">
              What decision are you making?
            </label>
          <input
            type="text"
            value={decisionTitle}
            onChange={(e) => setDecisionTitle(e.target.value)}
            placeholder="e.g., Choosing between job offers, Selecting a college, Investment decision"
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-primary-500 focus:outline-none text-lg"
          />
        </div>

        {/* Options */}
        <div className="space-y-6 mb-8">
          {options.map((option, optIndex) => (
            <div
              key={option.id}
              className="bg-white rounded-lg shadow-md p-6 border-2 border-gray-200"
            >
              <div className="flex items-center justify-between mb-4">
                <input
                  type="text"
                  value={option.name}
                  onChange={(e) => updateOptionName(option.id, e.target.value)}
                  placeholder={`Option ${optIndex + 1} name`}
                  className="text-xl font-semibold border-b-2 border-gray-300 focus:border-primary-500 focus:outline-none flex-1 mr-4"
                />
                {options.length > 1 && (
                  <button
                    onClick={() => removeOption(option.id)}
                    className="text-red-500 hover:text-red-700 font-semibold"
                  >
                    Remove
                  </button>
                )}
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {/* Pros */}
                <div>
                  <h3 className="font-semibold text-green-600 mb-3 flex items-center">
                    <span className="text-2xl mr-2">✅</span> Pros
                  </h3>
                  <div className="space-y-2">
                    {option.pros.map((pro, proIndex) => (
                      <input
                        key={proIndex}
                        type="text"
                        value={pro}
                        onChange={(e) =>
                          updatePro(option.id, proIndex, e.target.value)
                        }
                        placeholder="Add a pro..."
                        className="w-full px-3 py-2 border border-gray-300 rounded focus:border-green-500 focus:outline-none"
                      />
                    ))}
                    <button
                      onClick={() => addPro(option.id)}
                      className="text-green-600 hover:text-green-700 text-sm font-semibold"
                    >
                      + Add Pro
                    </button>
                  </div>
                </div>

                {/* Cons */}
                <div>
                  <h3 className="font-semibold text-red-600 mb-3 flex items-center">
                    <span className="text-2xl mr-2">❌</span> Cons
                  </h3>
                  <div className="space-y-2">
                    {option.cons.map((con, conIndex) => (
                      <input
                        key={conIndex}
                        type="text"
                        value={con}
                        onChange={(e) =>
                          updateCon(option.id, conIndex, e.target.value)
                        }
                        placeholder="Add a con..."
                        className="w-full px-3 py-2 border border-gray-300 rounded focus:border-red-500 focus:outline-none"
                      />
                    ))}
                    <button
                      onClick={() => addCon(option.id)}
                      className="text-red-600 hover:text-red-700 text-sm font-semibold"
                    >
                      + Add Con
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Add Option Button */}
        <div className="text-center mb-8">
          <button
            onClick={addOption}
            className="bg-primary-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-700 transition"
          >
            + Add Another Option
          </button>
        </div>

          {/* Tips Section */}
          <div className="bg-primary-50 rounded-lg p-6 mt-8">
            <h3 className="text-xl font-semibold mb-4">💡 Decision Making Tips</h3>
            <ul className="space-y-2 text-gray-700">
              <li>• Be specific and honest when listing pros and cons</li>
              <li>• Consider both short-term and long-term impacts</li>
              <li>• Think about how each option aligns with your values and goals</li>
              <li>• Don't rush - take time to reflect on each option</li>
              <li>• Seek input from trusted friends or mentors if needed</li>
            </ul>
          </div>
        </div>
        )}

        {/* Bottom Info Section */}
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          <div className="bg-blue-50 rounded-lg p-6 text-center">
            <div className="text-4xl mb-3">⚡</div>
            <h3 className="font-bold text-lg mb-2">Save Time</h3>
            <p className="text-sm text-gray-600">
              Stop wasting precious time on small decisions. Use our quick tools!
            </p>
          </div>
          <div className="bg-green-50 rounded-lg p-6 text-center">
            <div className="text-4xl mb-3">🎯</div>
            <h3 className="font-bold text-lg mb-2">Make Better Choices</h3>
            <p className="text-sm text-gray-600">
              From "what to eat" to career moves - we've got you covered!
            </p>
          </div>
          <div className="bg-purple-50 rounded-lg p-6 text-center">
            <div className="text-4xl mb-3">💼</div>
            <h3 className="font-bold text-lg mb-2">Expert Guidance</h3>
            <p className="text-sm text-gray-600">
              Need help with big decisions? Email us for personalized advice!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
