// app/chapters/week-7/page.tsx
'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Week7Chapter() {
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
        body: JSON.stringify({ question: input, selected_text: selectedText, chapter_id: 'week-7' })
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
            <h1 className="text-4xl font-bold text-white mb-6">Week 7: Advanced Simulation Techniques</h1>
            
            <div className="prose prose-invert max-w-none">
              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">Simulating Sensors</h2>
              <p className="text-gray-200 leading-relaxed mb-6">
                Accurate sensor simulation is critical for developing perception algorithms. Gazebo provides comprehensive plugins for simulating cameras (RGB, depth, segmentation), LIDAR (2D and 3D), IMU (accelerometer, gyroscope, magnetometer), GPS, contact sensors, and force/torque sensors. Sensor plugins generate data that matches real hardware characteristics including noise profiles, update rates, field of view limitations, and measurement errors.
              </p>

              <div className="bg-purple-900/30 border border-purple-500/50 rounded-lg p-6 my-8">
                <h3 className="text-xl font-semibold text-purple-300 mb-3">Why Sensor Simulation Matters</h3>
                <p className="text-gray-200">
                  Testing perception algorithms on real hardware is expensive and time-consuming. Simulation allows rapid iteration, testing edge cases, and evaluating algorithm robustness under controlled conditions. You can test sensor failures, extreme conditions, and rare scenarios that would be difficult to reproduce in reality.
                </p>
              </div>

              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">Camera Simulation</h2>
              <p className="text-gray-200 leading-relaxed mb-6">
                Camera plugins produce images identical to ROS camera topics. Key parameters include resolution (pixel dimensions), field of view (horizontal and vertical angles), update rate (frames per second), distortion model (radial and tangential coefficients), exposure and gain settings, noise characteristics (Gaussian, salt-and-pepper), and motion blur effects.
              </p>

              <div className="space-y-4 mb-8">
                <div className="bg-black/60 border border-blue-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-blue-300 mb-2">RGB Cameras</h4>
                  <p className="text-gray-300 mb-3">Standard color cameras output 3-channel images (red, green, blue). Parameters like white balance, gamma correction, and color calibration can be configured. Useful for object detection, tracking, and visual servoing tasks.</p>
                  <p className="text-sm text-gray-400">Typical resolution: 640x480 to 1920x1080, Update rate: 15-60 Hz</p>
                </div>

                <div className="bg-black/60 border border-green-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-green-300 mb-2">Depth Cameras</h4>
                  <p className="text-gray-300 mb-3">Depth cameras add per-pixel distance information using GPU-accelerated ray tracing. They simulate devices like Intel RealSense by outputting both RGB and depth channels. Essential for 3D reconstruction, obstacle avoidance, and grasp planning.</p>
                  <p className="text-sm text-gray-400">Depth range: 0.3m to 10m typical, Accuracy: ~1-5mm</p>
                </div>

                <div className="bg-black/60 border border-purple-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-purple-300 mb-2">Semantic/Segmentation Cameras</h4>
                  <p className="text-gray-300 mb-3">Output object class labels for each pixel instead of colors. Each object in the scene is assigned a unique ID or class label. Perfect for training semantic segmentation networks without manual annotation.</p>
                  <p className="text-sm text-gray-400">Outputs: Instance masks, semantic classes, bounding boxes</p>
                </div>
              </div>

              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">LIDAR Simulation</h2>
              <p className="text-gray-200 leading-relaxed mb-6">
                LIDAR plugins emit virtual laser beams and compute intersection points with world geometry using ray casting. Parameters include number of horizontal rays (angular resolution), number of vertical layers (for 3D LIDAR), range (minimum and maximum distance), angular field of view (horizontal and vertical), update rate (scans per second), and noise model (Gaussian, uniform distribution).
              </p>

              <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 border border-purple-500/30 rounded-lg p-6 my-8">
                <h3 className="text-xl font-semibold text-purple-300 mb-3">2D vs 3D LIDAR</h3>
                <p className="text-gray-200 mb-3">
                  <strong>2D LIDAR:</strong> Single horizontal plane of laser beams. Faster and simpler. Used for mobile robot navigation and obstacle detection in flat environments.
                </p>
                <p className="text-gray-200">
                  <strong>3D LIDAR:</strong> Multiple laser rings at different vertical angles. Creates 3D point clouds. Used for autonomous vehicles, mapping complex 3D environments, and humanoid robot perception.
                </p>
              </div>

              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">IMU Simulation</h2>
              <p className="text-gray-200 leading-relaxed mb-6">
                IMU plugins provide linear acceleration (from accelerometers), angular velocity (from gyroscopes), and orientation (from magnetometer combined with sensor fusion). They simulate realistic sensor characteristics including white noise, random walk bias drift, update rate variations, axis misalignment, temperature-dependent drift, and saturation limits.
              </p>

              <div className="space-y-4 mb-8">
                <div className="bg-black/60 border border-orange-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-orange-300 mb-2">Accelerometer Simulation</h4>
                  <p className="text-gray-300">Measures linear acceleration in 3 axes. Includes gravity (9.81 m/s²) as a constant bias. Noise and bias drift are configured to match real sensors like MPU6050 or BMI088. Critical for detecting robot motion and orientation.</p>
                </div>

                <div className="bg-black/60 border border-orange-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-orange-300 mb-2">Gyroscope Simulation</h4>
                  <p className="text-gray-300">Measures angular velocity (rotation rate) in 3 axes. Gyro drift is a major challenge—small errors accumulate over time. Simulation can model this drift realistically for algorithm testing. Used for fast orientation tracking and balance control.</p>
                </div>

                <div className="bg-black/60 border border-orange-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-orange-300 mb-2">Magnetometer Simulation</h4>
                  <p className="text-gray-300">Measures magnetic field direction for absolute orientation reference. Simulates local magnetic distortions from metal objects and electronics. Helps correct gyroscope drift for long-term orientation estimation.</p>
                </div>
              </div>

              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">Unity for Robot Visualization</h2>
              <p className="text-gray-200 leading-relaxed mb-6">
                While Gazebo excels at physics simulation, Unity provides superior rendering quality and human interaction visualization. Unity can subscribe to ROS topics via ROS-TCP-Connector bridge and display robot state, sensor visualization, environment rendering, human avatars for HRI testing, and custom UI elements for control and monitoring.
              </p>

              <div className="bg-blue-900/30 border border-blue-500/50 rounded-lg p-6 my-8">
                <h3 className="text-xl font-semibold text-blue-300 mb-3">Gazebo + Unity Pipeline</h3>
                <p className="text-gray-200 mb-3">Common workflow in robotics development:</p>
                <ol className="text-gray-300 space-y-2 ml-4">
                  <li>1. Use Gazebo for physics simulation and sensor data generation</li>
                  <li>2. Train AI algorithms using Gazebo's fast, parallelizable simulation</li>
                  <li>3. Use Unity for high-quality visualization and demonstrations</li>
                  <li>4. Test human-robot interaction scenarios in Unity with avatars</li>
                  <li>5. ROS 2 bridges the two systems seamlessly</li>
                </ol>
              </div>

              <p className="text-gray-200 leading-relaxed mb-6">
                Unity's asset store provides thousands of 3D models, animations, and environments. Its real-time rendering with global illumination creates photorealistic visuals for demos and presentations. Unity also supports VR/AR headsets for immersive robot control and teleoperation.
              </p>

              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">The Sim-to-Real Gap</h2>
              <p className="text-gray-200 leading-relaxed mb-6">
                The challenge of transferring behaviors learned in simulation to real robots is called the sim-to-real gap. This gap arises from physics approximations (simplified contact models, friction), sensor models (noise, latency, artifacts), unmodeled dynamics (cable drag, actuator backlash), and environmental variations (lighting changes, surface properties).
              </p>

              <div className="space-y-4 mb-8">
                <div className="bg-gradient-to-r from-green-900/50 to-blue-900/50 border border-green-500/30 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-green-300 mb-3">Domain Randomization</h3>
                  <p className="text-gray-200 mb-3">
                    Vary simulation parameters during training to create robust policies. Randomize object positions, colors, textures, lighting conditions, camera parameters, friction coefficients, and object masses. The policy learns to handle variations and generalizes better to reality.
                  </p>
                  <p className="text-sm text-gray-400">Used successfully for robotic grasping and manipulation tasks</p>
                </div>

                <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 border border-blue-500/30 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-blue-300 mb-3">System Identification</h3>
                  <p className="text-gray-200 mb-3">
                    Measure real robot dynamics through experiments. Collect data on actual motor response, joint friction, link masses, and sensor characteristics. Update simulation parameters to match measured values as closely as possible.
                  </p>
                  <p className="text-sm text-gray-400">Reduces sim-real gap by making simulation more accurate</p>
                </div>

                <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 border border-purple-500/30 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-purple-300 mb-3">Progressive Transfer</h3>
                  <p className="text-gray-200 mb-3">
                    Start with simple tasks in simulation, deploy to hardware, collect real data, and fine-tune in simulation with real data. Gradually increase task complexity. Each iteration reduces the gap between simulation and reality.
                  </p>
                  <p className="text-sm text-gray-400">Requires less real-world data than pure real-world training</p>
                </div>

                <div className="bg-gradient-to-r from-pink-900/50 to-orange-900/50 border border-pink-500/30 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-pink-300 mb-3">Residual Learning</h3>
                  <p className="text-gray-200 mb-3">
                    Train a base policy in simulation, then train a residual policy on real hardware that corrects for sim-real differences. The residual policy learns only the corrections needed, requiring less real-world data.
                  </p>
                  <p className="text-sm text-gray-400">Combines benefits of simulation and real-world learning</p>
                </div>
              </div>

              <div className="bg-pink-900/30 border border-pink-500/50 rounded-lg p-6 my-8">
                <h3 className="text-xl font-semibold text-pink-300 mb-3">Learning Checkpoint</h3>
                <ul className="text-gray-200 space-y-2">
                  <li>✓ Understand camera, LIDAR, IMU simulation</li>
                  <li>✓ Know sensor noise modeling and characteristics</li>
                  <li>✓ Can integrate Unity with Gazebo for visualization</li>
                  <li>✓ Understand sim-to-real gap challenges</li>
                  <li>✓ Know strategies for bridging simulation and reality</li>
                </ul>
              </div>
            </div>

            <div className="flex justify-between mt-12 pt-8 border-t border-purple-500/30">
              <Link href="/chapters/week-6" className="text-purple-400 hover:text-purple-300">← Week 6</Link>
              <Link href="/chapters/week-8" className="text-purple-400 hover:text-purple-300">Next: Week 8 →</Link>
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