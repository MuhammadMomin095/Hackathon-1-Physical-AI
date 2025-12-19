// app/chapters/week-6/page.tsx
'use client';
import { useState } from 'react';
import Link from 'next/link';

export default function Week6Chapter() {
  const [showChatbot, setShowChatbot] = useState(false);
  const [selectedText, setSelectedText] = useState('');
  const [messages, setMessages] = useState<Array<{role: string, content: string}>>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleTextSelection = () => {
    const selection = window.getSelection()?.toString();
    if (selection && selection.length > 10) { setSelectedText(selection); setShowChatbot(true); }
  };

  const handleSendMessage = async () => {
    if (!input.trim()) return;
    const userMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]); setInput(''); setLoading(true);
    try {
      const response = await fetch('/api/chat', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: input, selected_text: selectedText, chapter_id: 'week-6' })
      });
      const data = await response.json();
      setMessages(prev => [...prev, { role: 'assistant', content: data.answer }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: 'Sorry, error occurred.' }]);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-purple-900">
      <header className="border-b border-purple-500/20 backdrop-blur-sm bg-black/30 sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="text-purple-400 hover:text-purple-300">← Back</Link>
          <button onClick={() => setShowChatbot(!showChatbot)} className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700">{showChatbot ? 'Hide' : 'Show'} AI Assistant</button>
        </div>
      </header>
      <div className="container mx-auto px-6 py-12 flex gap-8">
        <div className="flex-1">
          <article className="bg-black/40 backdrop-blur-sm border border-purple-500/30 rounded-xl p-8" onMouseUp={handleTextSelection}>
            <h1 className="text-4xl font-bold text-white mb-6">Week 6: Robot Simulation with Gazebo</h1>
            <div className="prose prose-invert max-w-none">
              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">Why Simulation is Essential</h2>
              <p className="text-gray-200 leading-relaxed mb-6">Simulation enables safe testing of robot behaviors before deployment on expensive hardware. Physical robots can be damaged during testing, environments can be dangerous, and hardware availability is limited. Simulation accelerates development by removing these constraints. You can test thousands of scenarios overnight that would take months on real hardware.</p>
              <p className="text-gray-200 leading-relaxed mb-6">Simulation allows testing in conditions that are dangerous (volcanoes, space), expensive (underwater, aerial), or impossible in reality (different gravity, extreme weather). It provides perfect ground truth for algorithm validation—you know exact robot pose, obstacle positions, and sensor readings without measurement uncertainty.</p>
              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">Gazebo Classic vs. Gazebo (Ignition)</h2>
              <p className="text-gray-200 leading-relaxed mb-6">Gazebo Classic (versions 1-11) is the older simulator tightly coupled with ROS 1. It's mature, well-documented, and has extensive plugin library. However, it's showing its age with monolithic architecture, limited rendering quality, and difficulty adding new features.</p>
              <p className="text-gray-200 leading-relaxed mb-6">Gazebo (formerly Ignition, now just "Gazebo") is the next-generation simulator designed from scratch for ROS 2 and modern robotics. It has modular architecture, modern rendering with PBR materials, better physics engines, improved sensor models, distributed simulation support, and native ROS 2 integration.</p>
              <div className="space-y-4 mb-8">
                <div className="bg-purple-900/30 border border-purple-500/50 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-purple-300 mb-2">Key Improvements in New Gazebo</h4>
                  <ul className="text-gray-300 space-y-2 ml-4">
                    <li>• Multiple physics engines (ODE, Bullet, DART, Simbody)</li>
                    <li>• Modern rendering with physically-based rendering</li>
                    <li>• Better sensor noise models and characteristics</li>
                    <li>• Distributed simulation across multiple machines</li>
                    <li>• Improved plugin system for extensibility</li>
                    <li>• Native ROS 2 integration without bridges</li>
                  </ul>
                </div>
              </div>
              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">SDF Format</h2>
              <p className="text-gray-200 leading-relaxed mb-6">Simulation Description Format (SDF) is more powerful than URDF. While URDF focuses on robot description, SDF describes entire simulated worlds. SDF supports multiple robots in one file, complete worlds with terrain and lights, plugins for custom behavior, accurate sensor models with noise, closed kinematic loops, and nested model composition.</p>
              <div className="bg-blue-900/30 border border-blue-500/50 rounded-lg p-6 my-8">
                <h3 className="text-xl font-semibold text-blue-300 mb-3">SDF vs URDF</h3>
                <p className="text-gray-200 mb-3">URDF: Single robot, simple sensors, limited to tree structures, ROS-specific. SDF: Multiple robots, accurate sensors, supports loops, simulator-agnostic standard.</p>
              </div>
              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">Physics Engines</h2>
              <p className="text-gray-200 leading-relaxed mb-6">Gazebo supports multiple physics engines, each with different trade-offs between speed, accuracy, and features:</p>
              <div className="grid md:grid-cols-2 gap-4 my-8">
                <div className="bg-black/60 border border-green-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-green-300 mb-2">ODE (Open Dynamics Engine)</h4>
                  <p className="text-gray-300 text-sm mb-2">Default engine in Gazebo Classic. Fast but less accurate for complex contacts. Good for mobile robots and basic testing. Struggles with stacking and grasping scenarios.</p>
                </div>
                <div className="bg-black/60 border border-blue-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-blue-300 mb-2">Bullet</h4>
                  <p className="text-gray-300 text-sm mb-2">Better collision detection than ODE. Good balance of speed and accuracy. Used in many game engines and VR applications. Handles complex geometries well.</p>
                </div>
                <div className="bg-black/60 border border-purple-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-purple-300 mb-2">DART</h4>
                  <p className="text-gray-300 text-sm mb-2">Advanced constraints and closed-loop mechanisms. More accurate but slower than ODE/Bullet. Best for manipulation tasks requiring precise contact modeling.</p>
                </div>
                <div className="bg-black/60 border border-orange-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-orange-300 mb-2">Simbody</h4>
                  <p className="text-gray-300 text-sm mb-2">Designed for biomechanics and humanoid robots. Excellent for articulated systems. Accurate muscle and tendon models. Slower but very precise for bipedal locomotion.</p>
                </div>
              </div>
              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">Creating Your First World</h2>
              <p className="text-gray-200 leading-relaxed mb-6">A Gazebo world is an SDF file containing everything needed for simulation. It includes physics settings (gravity, timestep, iterations), models (robots, objects, obstacles), light sources (sun, point, spot), collision properties, plugins for custom behavior, and GUI configuration.</p>
              <div className="bg-purple-900/30 border border-purple-500/50 rounded-lg p-6 my-8">
                <h3 className="text-xl font-semibold text-purple-300 mb-3">World Building Methods</h3>
                <ul className="text-gray-300 space-y-2">
                  <li>• Programmatically: Write SDF XML directly</li>
                  <li>• GUI: Drag and drop models in Gazebo interface</li>
                  <li>• Import: Convert from Unity, Unreal, Blender</li>
                  <li>• Procedural: Generate worlds with Python scripts</li>
                </ul>
              </div>
              <div className="bg-pink-900/30 border border-pink-500/50 rounded-lg p-6 my-8">
                <h3 className="text-xl font-semibold text-pink-300 mb-3">Learning Checkpoint</h3>
                <ul className="text-gray-200 space-y-2">
                  <li>✓ Understand benefits of simulation for robotics</li>
                  <li>✓ Know differences between Gazebo Classic and new Gazebo</li>
                  <li>✓ Can choose appropriate physics engine for task</li>
                  <li>✓ Understand SDF format advantages over URDF</li>
                  <li>✓ Can create basic simulation worlds</li>
                </ul>
              </div>
            </div>
            <div className="flex justify-between mt-12 pt-8 border-t border-purple-500/30">
              <Link href="/chapters/week-5" className="text-purple-400 hover:text-purple-300">← Week 5</Link>
              <Link href="/chapters/week-7" className="text-purple-400 hover:text-purple-300">Week 7 →</Link>
            </div>
          </article>
        </div>
        {showChatbot && (
          <div className="w-96 sticky top-24 h-[calc(100vh-8rem)]">
            <div className="bg-black/60 backdrop-blur-sm border border-blue-500/30 rounded-xl p-6 h-full flex flex-col">
              <h3 className="text-xl font-bold text-blue-300 mb-4">AI Assistant</h3>
              {selectedText && (<div className="bg-blue-900/30 border border-blue-500/30 rounded-lg p-3 mb-4"><p className="text-xs text-gray-400 mb-1">Selected:</p><p className="text-sm text-gray-200 line-clamp-3">{selectedText}</p><button onClick={() => setSelectedText('')} className="text-xs text-blue-400 mt-2">Clear</button></div>)}
              <div className="flex-1 bg-black/40 rounded-lg p-4 mb-4 overflow-y-auto">{messages.length === 0 ? (<p className="text-gray-400 text-sm">Ask questions...</p>) : (<div className="space-y-4">{messages.map((msg, idx) => (<div key={idx} className={msg.role === 'user' ? 'text-right' : 'text-left'}><div className={`inline-block p-3 rounded-lg ${msg.role === 'user' ? 'bg-blue-600 text-white' : 'bg-gray-700 text-gray-200'}`}>{msg.content}</div></div>))}{loading && <div className="text-gray-400 text-sm">Thinking...</div>}</div>)}</div>
              <div className="flex gap-2"><input type="text" value={input} onChange={(e) => setInput(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()} placeholder="Ask..." className="flex-1 bg-black/60 border border-blue-500/30 rounded-lg px-4 py-2 text-white placeholder-gray-500" /><button onClick={handleSendMessage} disabled={loading} className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50">Send</button></div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}