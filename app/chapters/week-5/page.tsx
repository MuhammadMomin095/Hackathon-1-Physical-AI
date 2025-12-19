// app/chapters/week-5/page.tsx
'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Week5Chapter() {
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
        body: JSON.stringify({ question: input, selected_text: selectedText, chapter_id: 'week-5' })
      });
      const data = await response.json();
      setMessages(prev => [...prev, { role: 'assistant', content: data.answer }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: 'Sorry, there was an error.' }]);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-purple-900">
      <header className="border-b border-purple-500/20 backdrop-blur-sm bg-black/30 sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="text-purple-400 hover:text-purple-300">← Back to Home</Link>
          <button onClick={() => setShowChatbot(!showChatbot)} className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700">
            {showChatbot ? 'Hide' : 'Show'} AI Assistant
          </button>
        </div>
      </header>

      <div className="container mx-auto px-6 py-12 flex gap-8">
        <div className="flex-1">
          <article className="bg-black/40 backdrop-blur-sm border border-purple-500/30 rounded-xl p-8" onMouseUp={handleTextSelection}>
            <h1 className="text-4xl font-bold text-white mb-6">Week 5: Advanced ROS 2 Programming</h1>
            
            <div className="prose prose-invert max-w-none">
              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">Actions in Detail</h2>
              <p className="text-gray-200 leading-relaxed mb-6">
                Actions are designed for preemptable, long-running tasks. They consist of three parts: Goal (what to do), Feedback (progress updates during execution), and Result (final outcome when complete). Unlike services which block until completion, actions allow monitoring progress and cancellation during execution.
              </p>

              <div className="bg-purple-900/30 border border-purple-500/50 rounded-lg p-6 my-8">
                <h3 className="text-xl font-semibold text-purple-300 mb-3">Action Components</h3>
                <ul className="text-gray-200 space-y-2">
                  <li><strong>Goal:</strong> The task to accomplish (e.g., navigate to position x,y)</li>
                  <li><strong>Feedback:</strong> Progress updates sent periodically (current position, distance remaining)</li>
                  <li><strong>Result:</strong> Final outcome when task completes or fails (success/failure, final state)</li>
                  <li><strong>Cancel:</strong> Ability to stop execution mid-way</li>
                </ul>
              </div>

              <p className="text-gray-200 leading-relaxed mb-6">
                Actions are implemented using five topics internally: goal (client to server), cancel (client requests cancellation), status (server reports goal status), feedback (server sends progress), and result (server sends final outcome). This complexity is hidden behind simple client and server APIs.
              </p>

              <div className="space-y-4 mb-8">
                <div className="bg-black/60 border border-purple-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-purple-300 mb-2">Action Servers</h4>
                  <p className="text-gray-300 mb-3">Action servers process incoming goals. They can accept or reject goals based on preconditions. During execution, servers send periodic feedback to inform clients of progress. They handle cancellation requests gracefully, stopping execution and returning appropriate results. Servers can manage multiple goals simultaneously or queue them.</p>
                  <p className="text-sm text-gray-400">Common server examples: navigation, manipulation, trajectory execution</p>
                </div>

                <div className="bg-black/60 border border-purple-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-purple-300 mb-2">Action Clients</h4>
                  <p className="text-gray-300 mb-3">Action clients send goals and monitor execution asynchronously. They receive feedback callbacks during execution, get notified when results are ready, and can cancel goals mid-execution. Clients can send multiple goals and track them independently using goal handles.</p>
                  <p className="text-sm text-gray-400">Clients don't block the main thread, allowing UI to remain responsive</p>
                </div>
              </div>

              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">Lifecycle Nodes</h2>
              <p className="text-gray-200 leading-relaxed mb-6">
                Managed nodes (lifecycle nodes) go through a defined lifecycle with distinct states. This provides deterministic behavior during startup, shutdown, and error recovery. Lifecycle management is critical for production robots where you need controlled initialization sequences.
              </p>

              <div className="grid md:grid-cols-2 gap-4 my-8">
                <div className="bg-gradient-to-br from-purple-900/50 to-blue-900/50 border border-purple-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-purple-300 mb-2">Unconfigured State</h4>
                  <p className="text-gray-300 text-sm">Initial state after node creation. No resources allocated yet. Node is essentially dormant.</p>
                </div>
                <div className="bg-gradient-to-br from-blue-900/50 to-green-900/50 border border-blue-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-blue-300 mb-2">Inactive State</h4>
                  <p className="text-gray-300 text-sm">Node is configured but not running. Resources allocated but not actively processing data. Ready to activate quickly.</p>
                </div>
                <div className="bg-gradient-to-br from-green-900/50 to-orange-900/50 border border-green-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-green-300 mb-2">Active State</h4>
                  <p className="text-gray-300 text-sm">Fully operational. Processing data, publishing messages, executing tasks. This is normal running state.</p>
                </div>
                <div className="bg-gradient-to-br from-orange-900/50 to-red-900/50 border border-orange-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-orange-300 mb-2">Finalized State</h4>
                  <p className="text-gray-300 text-sm">Node is shutting down. Resources being cleaned up. Terminal state before destruction.</p>
                </div>
              </div>

              <p className="text-gray-200 leading-relaxed mb-6">
                Transitions between states are triggered by state transitions: configure (unconfigured → inactive), activate (inactive → active), deactivate (active → inactive), cleanup (inactive → unconfigured), and shutdown (any state → finalized). Each transition can execute custom code for initialization or cleanup.
              </p>

              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">TF2: Coordinate Frame Transforms</h2>
              <p className="text-gray-200 leading-relaxed mb-6">
                The TF2 library manages coordinate frames and transforms between them over time. It answers spatial questions like "Where is the robot's gripper relative to the base?" or "Where was this detected object 2 seconds ago when we started approaching it?"
              </p>

              <div className="bg-blue-900/30 border border-blue-500/50 rounded-lg p-6 my-8">
                <h3 className="text-xl font-semibold text-blue-300 mb-3">TF2 Tree Structure for Humanoid Robot</h3>
                <p className="text-gray-200 mb-3">Transforms form a tree hierarchy. Every frame has one parent but can have multiple children:</p>
                <ul className="text-gray-300 space-y-2 ml-4 font-mono text-sm">
                  <li>world (fixed reference frame)</li>
                  <li>└─ base_link (robot position in world)</li>
                  <li>&nbsp;&nbsp;&nbsp;├─ torso (torso relative to base)</li>
                  <li>&nbsp;&nbsp;&nbsp;│&nbsp;&nbsp;├─ head (head position)</li>
                  <li>&nbsp;&nbsp;&nbsp;│&nbsp;&nbsp;│&nbsp;&nbsp;└─ camera (camera on head)</li>
                  <li>&nbsp;&nbsp;&nbsp;│&nbsp;&nbsp;├─ left_shoulder</li>
                  <li>&nbsp;&nbsp;&nbsp;│&nbsp;&nbsp;│&nbsp;&nbsp;└─ left_elbow</li>
                  <li>&nbsp;&nbsp;&nbsp;│&nbsp;&nbsp;│&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;└─ left_wrist</li>
                  <li>&nbsp;&nbsp;&nbsp;│&nbsp;&nbsp;│&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;└─ left_hand</li>
                  <li>&nbsp;&nbsp;&nbsp;│&nbsp;&nbsp;└─ right_shoulder</li>
                  <li>&nbsp;&nbsp;&nbsp;│&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;└─ right_elbow</li>
                  <li>&nbsp;&nbsp;&nbsp;│&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;└─ right_wrist</li>
                  <li>&nbsp;&nbsp;&nbsp;│&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;└─ right_hand</li>
                  <li>&nbsp;&nbsp;&nbsp;└─ sensors (sensor mount)</li>
                  <li>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;└─ lidar (LIDAR sensor)</li>
                </ul>
              </div>

              <p className="text-gray-200 leading-relaxed mb-6">
                TF2 maintains a tree of coordinate transformations and can transform points, poses, and vectors between any two frames. It handles time synchronization, buffering transforms over time, and efficiently computing transform chains. TF2 also extrapolates transforms into the near future and interpolates between saved transforms.
              </p>

              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">URDF and Robot Description</h2>
              <p className="text-gray-200 leading-relaxed mb-6">
                Unified Robot Description Format (URDF) is an XML format for describing robot geometry and kinematics. URDF files define the complete physical structure of a robot including links, joints, sensors, and actuators.
              </p>

              <div className="space-y-4 mb-8">
                <div className="bg-black/60 border border-purple-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-purple-300 mb-2">Links (Rigid Bodies)</h4>
                  <p className="text-gray-300">Links represent rigid bodies in the robot. Each link has visual geometry (detailed meshes for rendering), collision geometry (simplified shapes for physics simulation), and inertial properties (mass, center of mass, inertia tensor for dynamics).</p>
                </div>

                <div className="bg-black/60 border border-purple-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-purple-300 mb-2">Joints (Connections)</h4>
                  <p className="text-gray-300">Joints connect links and define motion types: fixed (no motion), revolute (rotation around axis with limits), continuous (unlimited rotation), prismatic (linear sliding), planar (2D motion in plane), and floating (6 DOF, unconstrained).</p>
                </div>

                <div className="bg-black/60 border border-purple-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-purple-300 mb-2">Sensors and Actuators</h4>
                  <p className="text-gray-300">URDF can include sensor descriptions (cameras, LIDAR) and actuator specifications (motors, grippers). Gazebo plugins read these to simulate sensor behavior and motor control.</p>
                </div>
              </div>

              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">ROS 2 Control Framework</h2>
              <p className="text-gray-200 leading-relaxed mb-6">
                ros2_control provides a standardized framework for real-time control of robots. It separates controller logic from hardware interfaces, enabling the same controller code to work with simulation or real hardware.
              </p>

              <div className="space-y-4 mb-8">
                <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 border border-purple-500/30 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-purple-300 mb-3">Controller Manager</h3>
                  <p className="text-gray-200 mb-3">The controller manager loads and manages multiple controllers. It handles controller lifecycle (loading, configuring, starting, stopping), switches between controllers safely, and provides interfaces for dynamic controller loading at runtime.</p>
                  <p className="text-sm text-gray-400">Runs in a real-time loop to meet strict timing requirements</p>
                </div>

                <div className="bg-gradient-to-r from-purple-900/50 to-blue-900/50 border border-purple-500/30 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-blue-300 mb-3">Hardware Interface</h3>
                  <p className="text-gray-200 mb-3">Hardware interfaces abstract motor drivers and sensors. They provide read() methods to get sensor data and joint states, and write() methods to send motor commands. The same controller can work with Gazebo simulation or real motors by swapping hardware interfaces.</p>
                  <p className="text-sm text-gray-400">Implements vendor-specific communication protocols</p>
                </div>

                <div className="bg-gradient-to-r from-purple-900/50 to-green-900/50 border border-purple-500/30 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-green-300 mb-3">Standard Controllers</h3>
                  <p className="text-gray-200 mb-3">Pre-built controllers for common tasks:</p>
                  <ul className="text-gray-300 space-y-1 ml-4 text-sm">
                    <li>• <strong>Joint Trajectory Controller:</strong> Follows joint space trajectories</li>
                    <li>• <strong>Differential Drive Controller:</strong> Controls wheeled mobile bases</li>
                    <li>• <strong>Gripper Action Controller:</strong> Opens and closes grippers</li>
                    <li>• <strong>Forward Command Controller:</strong> Simple pass-through for direct control</li>
                    <li>• <strong>Joint State Broadcaster:</strong> Publishes current joint states</li>
                  </ul>
                </div>
              </div>

              <div className="bg-pink-900/30 border border-pink-500/50 rounded-lg p-6 my-8">
                <h3 className="text-xl font-semibold text-pink-300 mb-3">Learning Checkpoint</h3>
                <ul className="text-gray-200 space-y-2">
                  <li>✓ Understand action goal-feedback-result pattern</li>
                  <li>✓ Know lifecycle node states and transitions</li>
                  <li>✓ Can query TF2 for coordinate transforms</li>
                  <li>✓ Understand URDF robot description format</li>
                  <li>✓ Familiar with ros2_control architecture</li>
                </ul>
              </div>
            </div>

            <div className="flex justify-between mt-12 pt-8 border-t border-purple-500/30">
              <Link href="/chapters/week-4" className="text-purple-400 hover:text-purple-300">← Week 4</Link>
              <Link href="/chapters/week-6" className="text-purple-400 hover:text-purple-300">Next: Week 6 →</Link>
            </div>
          </article>
        </div>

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
                  <p className="text-gray-400 text-sm">Select text or ask questions...</p>
                ) : (
                  <div className="space-y-4">
                    {messages.map((msg, idx) => (
                      <div key={idx} className={msg.role === 'user' ? 'text-right' : 'text-left'}>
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
                <input type="text" value={input} onChange={(e) => setInput(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()} placeholder="Ask..." className="flex-1 bg-black/60 border border-blue-500/30 rounded-lg px-4 py-2 text-white placeholder-gray-500" />
                <button onClick={handleSendMessage} disabled={loading} className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50">Send</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}