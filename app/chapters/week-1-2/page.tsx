// app/chapters/week-1-2/page.tsx
'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Week12Chapter() {
  const [showChatbot, setShowChatbot] = useState(false);
  const [selectedText, setSelectedText] = useState('');
  const [messages, setMessages] = useState<Array<{role: string, content: string}>>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleTextSelection = () => {
    const selection = window.getSelection()?.toString();
    if (selection && selection.length > 10) {
      setSelectedText(selection);
      setShowChatbot(true);
    }
  };

  const handleSendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: input,
          selected_text: selectedText,
          chapter_id: 'week-1-2'
        })
      });

      const data = await response.json();
      setMessages(prev => [...prev, { role: 'assistant', content: data.answer }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: 'Sorry, there was an error processing your request.' }]);
    }
    
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-purple-900">
      {/* Header */}
      <header className="border-b border-purple-500/20 backdrop-blur-sm bg-black/30 sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="text-purple-400 hover:text-purple-300">
            ← Back to Home
          </Link>
          <div className="flex gap-4">
            <button className="bg-purple-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-purple-700">
              Personalize Content
            </button>
            <button className="bg-pink-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-pink-700">
              Translate to Urdu
            </button>
            <button 
              onClick={() => setShowChatbot(!showChatbot)}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700"
            >
              {showChatbot ? 'Hide' : 'Show'} AI Assistant
            </button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-12 flex gap-8">
        {/* Main Content */}
        <div className="flex-1">
          <article 
            className="bg-black/40 backdrop-blur-sm border border-purple-500/30 rounded-xl p-8"
            onMouseUp={handleTextSelection}
          >
            <h1 className="text-4xl font-bold text-white mb-4">
              Weeks 1-2: Introduction to Physical AI
            </h1>
            
            <div className="prose prose-invert prose-purple max-w-none">
              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">
                What is Physical AI?
              </h2>
              
              <p className="text-gray-200 leading-relaxed mb-6">
                Physical AI represents a paradigm shift from purely digital artificial intelligence 
                to embodied systems that interact with and operate in the physical world. Unlike 
                traditional AI that exists solely in software, Physical AI combines computational 
                intelligence with mechanical systems, sensors, and actuators to create machines 
                that can perceive, reason about, and manipulate their environment.
              </p>

              <div className="bg-purple-900/30 border border-purple-500/50 rounded-lg p-6 my-8">
                <h3 className="text-xl font-semibold text-purple-300 mb-3">Key Concept</h3>
                <p className="text-gray-200">
                  Physical AI is the integration of artificial intelligence with robotic systems 
                  that can sense, understand, and interact with the physical world in real-time.
                </p>
              </div>

              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">
                From Digital to Embodied Intelligence
              </h2>
              
              <p className="text-gray-200 leading-relaxed mb-6">
                The transition from digital AI to embodied intelligence involves several critical 
                components:
              </p>

              <ul className="text-gray-200 space-y-3 mb-6">
                <li className="flex items-start">
                  <span className="text-purple-400 mr-3">•</span>
                  <span><strong>Perception:</strong> Robots must sense their environment through cameras, 
                  LIDAR, IMUs, and other sensors</span>
                </li>
                <li className="flex items-start">
                  <span className="text-purple-400 mr-3">•</span>
                  <span><strong>Cognition:</strong> AI models process sensor data to understand the 
                  world and make decisions</span>
                </li>
                <li className="flex items-start">
                  <span className="text-purple-400 mr-3">•</span>
                  <span><strong>Action:</strong> Motors and actuators execute commands to manipulate 
                  objects and navigate spaces</span>
                </li>
                <li className="flex items-start">
                  <span className="text-purple-400 mr-3">•</span>
                  <span><strong>Learning:</strong> Systems improve through interaction with the 
                  physical world</span>
                </li>
              </ul>

              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">
                Understanding Physical Laws
              </h2>
              
              <p className="text-gray-200 leading-relaxed mb-6">
                A fundamental challenge in Physical AI is teaching machines to understand and 
                respect the laws of physics. Digital AI operates in a world without friction, 
                gravity, or momentum. Physical AI must:
              </p>

              <div className="grid md:grid-cols-2 gap-4 my-8">
                <div className="bg-black/60 border border-purple-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-purple-300 mb-2">Gravity & Balance</h4>
                  <p className="text-gray-300 text-sm">
                    Humanoid robots must constantly maintain balance against gravitational forces, 
                    adjusting joint angles in real-time.
                  </p>
                </div>
                <div className="bg-black/60 border border-purple-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-purple-300 mb-2">Friction & Contact</h4>
                  <p className="text-gray-300 text-sm">
                    Grasping objects requires understanding contact forces and friction coefficients 
                    between surfaces.
                  </p>
                </div>
                <div className="bg-black/60 border border-purple-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-purple-300 mb-2">Momentum & Inertia</h4>
                  <p className="text-gray-300 text-sm">
                    Moving limbs and body parts requires accounting for mass distribution and 
                    momentum transfer.
                  </p>
                </div>
                <div className="bg-black/60 border border-purple-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-purple-300 mb-2">Collision Detection</h4>
                  <p className="text-gray-300 text-sm">
                    Robots must predict and avoid collisions with objects, people, and themselves.
                  </p>
                </div>
              </div>

              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">
                The Humanoid Robotics Landscape
              </h2>
              
              <p className="text-gray-200 leading-relaxed mb-6">
                Humanoid robots are designed to mimic human form and function. This anthropomorphic 
                design offers several advantages:
              </p>

              <ol className="text-gray-200 space-y-4 mb-6 list-decimal list-inside">
                <li className="leading-relaxed">
                  <strong>Human-Centered Environments:</strong> Our world is built for human bodies - 
                  stairs, doorknobs, chairs, and tools all assume human proportions and capabilities.
                </li>
                <li className="leading-relaxed">
                  <strong>Intuitive Interaction:</strong> Humans naturally understand humanoid body 
                  language and can predict robot intentions from posture and movement.
                </li>
                <li className="leading-relaxed">
                  <strong>Transfer Learning:</strong> The vast amount of human motion data (videos, 
                  motion capture) can be used to train humanoid robots.
                </li>
                <li className="leading-relaxed">
                  <strong>Versatility:</strong> A humanoid form factor can perform diverse tasks 
                  without requiring specialized designs for each application.
                </li>
              </ol>

              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">
                Sensor Systems Overview
              </h2>
              
              <p className="text-gray-200 leading-relaxed mb-6">
                Physical AI systems rely on multiple sensor modalities to perceive their environment:
              </p>

              <div className="space-y-4 mb-8">
                <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 border border-purple-500/30 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-purple-300 mb-3">LIDAR (Light Detection and Ranging)</h3>
                  <p className="text-gray-200 mb-2">
                    LIDAR sensors emit laser pulses and measure their return time to create precise 
                    3D maps of the environment. Essential for navigation and obstacle avoidance.
                  </p>
                  <p className="text-sm text-gray-400">
                    <strong>Use Case:</strong> Autonomous navigation, 3D mapping, distance measurement
                  </p>
                </div>

                <div className="bg-gradient-to-r from-purple-900/50 to-blue-900/50 border border-purple-500/30 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-purple-300 mb-3">Cameras (RGB & Depth)</h3>
                  <p className="text-gray-200 mb-2">
                    RGB cameras provide color information for object recognition, while depth cameras 
                    (like Intel RealSense) add distance measurements to each pixel.
                  </p>
                  <p className="text-sm text-gray-400">
                    <strong>Use Case:</strong> Object detection, visual servoing, human recognition
                  </p>
                </div>

                <div className="bg-gradient-to-r from-purple-900/50 to-green-900/50 border border-purple-500/30 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-purple-300 mb-3">IMU (Inertial Measurement Unit)</h3>
                  <p className="text-gray-200 mb-2">
                    IMUs combine accelerometers, gyroscopes, and magnetometers to track orientation, 
                    acceleration, and angular velocity.
                  </p>
                  <p className="text-sm text-gray-400">
                    <strong>Use Case:</strong> Balance control, pose estimation, motion tracking
                  </p>
                </div>

                <div className="bg-gradient-to-r from-purple-900/50 to-orange-900/50 border border-purple-500/30 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-purple-300 mb-3">Force/Torque Sensors</h3>
                  <p className="text-gray-200 mb-2">
                    These sensors measure forces and torques applied to robot joints and end-effectors, 
                    enabling compliant manipulation and safe human-robot interaction.
                  </p>
                  <p className="text-sm text-gray-400">
                    <strong>Use Case:</strong> Grasping, assembly tasks, collaborative robotics
                  </p>
                </div>
              </div>

              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">
                The Road Ahead
              </h2>
              
              <p className="text-gray-200 leading-relaxed mb-6">
                In the coming weeks, you will learn how to integrate these concepts into working 
                robotic systems. You'll start with ROS 2, the middleware that connects all robot 
                components, then move to simulation environments like Gazebo and Unity, before 
                finally working with NVIDIA Isaac for advanced AI-powered perception and control.
              </p>

              <div className="bg-pink-900/30 border border-pink-500/50 rounded-lg p-6 my-8">
                <h3 className="text-xl font-semibold text-pink-300 mb-3">🎯 Learning Checkpoint</h3>
                <p className="text-gray-200 mb-3">
                  Before moving to the next module, ensure you understand:
                </p>
                <ul className="text-gray-200 space-y-2">
                  <li>✓ The difference between digital AI and Physical AI</li>
                  <li>✓ Why humanoid robots are well-suited for human environments</li>
                  <li>✓ The four main sensor types used in robotics</li>
                  <li>✓ How physical laws constrain robot behavior</li>
                </ul>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex justify-between mt-12 pt-8 border-t border-purple-500/30">
              <Link 
                href="/"
                className="text-purple-400 hover:text-purple-300 flex items-center gap-2"
              >
                ← Previous: Home
              </Link>
              <Link 
                href="/chapters/ros2-intro"
                className="text-purple-400 hover:text-purple-300 flex items-center gap-2"
              >
                Next: Introduction to ROS 2 →
              </Link>
            </div>
          </article>
        </div>

        {/* Chatbot Sidebar */}
        {showChatbot && (
          <div className="w-96 sticky top-24 h-[calc(100vh-8rem)]">
            <div className="bg-black/60 backdrop-blur-sm border border-blue-500/30 rounded-xl p-6 h-full flex flex-col">
              <h3 className="text-xl font-bold text-blue-300 mb-4">AI Assistant</h3>
              
              {selectedText && (
                <div className="bg-blue-900/30 border border-blue-500/30 rounded-lg p-3 mb-4">
                  <p className="text-xs text-gray-400 mb-1">Selected text:</p>
                  <p className="text-sm text-gray-200 line-clamp-3">{selectedText}</p>
                  <button onClick={() => setSelectedText('')} className="text-xs text-blue-400 mt-2">Clear</button>
                </div>
              )}
              
              <div className="flex-1 bg-black/40 rounded-lg p-4 mb-4 overflow-y-auto">
                {messages.length === 0 ? (
                  <p className="text-gray-400 text-sm">Select text or ask questions about this chapter...</p>
                ) : (
                  <div className="space-y-4">
                    {messages.map((msg, idx) => (
                      <div key={idx} className={`${msg.role === 'user' ? 'text-right' : 'text-left'}`}>
                        <div className={`inline-block p-3 rounded-lg ${msg.role === 'user' ? 'bg-blue-600 text-white' : 'bg-gray-700 text-gray-200'}`}>
                          {msg.content}
                        </div>
                      </div>
                    ))}
                    {loading && <div className="text-gray-400 text-sm">Thinking...</div>}
                  </div>
                )}
              </div>
              
              <div className="flex gap-2">
                <input 
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Ask about this chapter..."
                  className="flex-1 bg-black/60 border border-blue-500/30 rounded-lg px-4 py-2 text-white placeholder-gray-500"
                />
                <button onClick={handleSendMessage} disabled={loading} className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50">
                  Send
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}