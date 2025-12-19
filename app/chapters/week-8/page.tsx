// app/chapters/week-8/page.tsx
'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Week8Chapter() {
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
        body: JSON.stringify({ question: input, selected_text: selectedText, chapter_id: 'week-8' })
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
            <h1 className="text-4xl font-bold text-white mb-6">Week 8: NVIDIA Isaac Platform</h1>
            
            <div className="prose prose-invert max-w-none">
              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">Introduction to Isaac</h2>
              <p className="text-gray-200 leading-relaxed mb-6">
                NVIDIA Isaac is a comprehensive platform for developing, testing, and deploying AI-powered robots. It consists of three main components that work together seamlessly: Isaac Sim for photorealistic simulation and synthetic data generation, Isaac ROS for hardware-accelerated perception on edge devices, and Isaac SDK for robotics algorithms and development tools. Together, these components enable the complete robotics development pipeline from algorithm design to deployment.
              </p>

              <div className="bg-purple-900/30 border border-purple-500/50 rounded-lg p-6 my-8">
                <h3 className="text-xl font-semibold text-purple-300 mb-3">Why Isaac Platform?</h3>
                <p className="text-gray-200">
                  Traditional robotics development is slow because simulation doesn't match reality, perception algorithms are too slow for real-time use, and testing on hardware is expensive and dangerous. Isaac addresses all three challenges with photorealistic simulation, GPU-accelerated perception, and safe virtual testing.
                </p>
              </div>

              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">Isaac Sim and Omniverse</h2>
              <p className="text-gray-200 leading-relaxed mb-6">
                Isaac Sim is built on NVIDIA Omniverse, a platform for 3D collaboration and real-time simulation. It provides several cutting-edge capabilities: RTX ray-traced rendering for photorealistic visuals indistinguishable from reality, PhysX 5 for accurate rigid body physics and soft body dynamics, synthetic data generation for training AI models without manual labeling, domain randomization for robust sim-to-real transfer, and native USD support for industry-standard 3D content.
              </p>

              <div className="space-y-4 mb-8">
                <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 border border-purple-500/30 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-purple-300 mb-3">Photorealistic Rendering with RTX</h3>
                  <p className="text-gray-200 mb-3">
                    Isaac Sim uses NVIDIA RTX ray tracing for physically-based lighting. This creates realistic shadows, reflections, refractions, and global illumination. The visual quality is essential for training vision systems that must work in real-world lighting conditions.
                  </p>
                  <p className="text-sm text-gray-400">RTX enables real-time path tracing at 30+ FPS on RTX GPUs</p>
                </div>

                <div className="bg-gradient-to-r from-pink-900/50 to-blue-900/50 border border-pink-500/30 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-pink-300 mb-3">PhysX 5 Physics Engine</h3>
                  <p className="text-gray-200 mb-3">
                    PhysX 5 provides accurate simulation of rigid bodies, articulated systems, soft bodies, fluids, and cloth. It runs on GPU for massive parallelism—thousands of physics simulations can run simultaneously. Critical for training reinforcement learning policies efficiently.
                  </p>
                  <p className="text-sm text-gray-400">GPU acceleration enables 10,000+ parallel environments</p>
                </div>
              </div>

              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">Creating Environments in Isaac Sim</h2>
              <p className="text-gray-200 leading-relaxed mb-6">
                Isaac Sim uses USD (Universal Scene Description) format from Pixar. USD is a composable, layered format that allows non-destructive editing. You can reference assets, override properties, and create variants without duplicating data. Isaac Sim includes extensive libraries of robots (manipulators, mobile robots, humanoids), sensors (cameras, LIDAR, force/torque), and environments (warehouses, homes, outdoor scenes).
              </p>

              <div className="bg-blue-900/30 border border-blue-500/50 rounded-lg p-6 my-8">
                <h3 className="text-xl font-semibold text-blue-300 mb-3">Asset Import and Creation</h3>
                <ul className="text-gray-200 space-y-2">
                  <li>• Import CAD models (STEP, STL, OBJ) from SolidWorks, Fusion 360</li>
                  <li>• Import from Blender, Maya, 3ds Max via USD export</li>
                  <li>• Use NVIDIA Asset Library for pre-made robots and props</li>
                  <li>• Create procedurally with Python scripts for randomized scenes</li>
                  <li>• Convert URDF robot descriptions automatically</li>
                </ul>
              </div>

              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">Synthetic Data Generation</h2>
              <p className="text-gray-200 leading-relaxed mb-6">
                One of Isaac Sim's most powerful features is automatic generation of labeled training data. This eliminates the need for expensive manual annotation. Isaac Sim can generate RGB images with perfect pixel-level accuracy, 2D bounding boxes for object detection, 3D bounding boxes for 3D object detection, instance segmentation masks with unique IDs per object, semantic segmentation with class labels per pixel, depth maps for distance to every pixel, keypoints for pose estimation, surface normals for geometry understanding, and optical flow for motion analysis.
              </p>

              <div className="grid md:grid-cols-2 gap-4 my-8">
                <div className="bg-black/60 border border-green-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-green-300 mb-2">Object Detection Data</h4>
                  <p className="text-gray-300 text-sm">
                    Generate thousands of images with bounding boxes around objects. Vary object poses, lighting, camera angles, and backgrounds. Train YOLOv8, Faster R-CNN, or other detectors without manual labeling.
                  </p>
                </div>

                <div className="bg-black/60 border border-blue-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-blue-300 mb-2">Segmentation Masks</h4>
                  <p className="text-gray-300 text-sm">
                    Perfect pixel-level masks for every object. Essential for training semantic and instance segmentation networks like Mask R-CNN, U-Net, or DeepLab. No human annotation errors.
                  </p>
                </div>

                <div className="bg-black/60 border border-purple-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-purple-300 mb-2">Pose Estimation</h4>
                  <p className="text-gray-300 text-sm">
                    6DOF poses (position and orientation) for every object. Critical for robotic grasping and manipulation. Ground truth poses enable training without expensive motion capture systems.
                  </p>
                </div>

                <div className="bg-black/60 border border-orange-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-orange-300 mb-2">Depth and Normals</h4>
                  <p className="text-gray-300 text-sm">
                    Depth maps for 3D reconstruction and obstacle avoidance. Surface normals for geometry understanding. Both computed instantly without real depth cameras.
                  </p>
                </div>
              </div>

              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">Domain Randomization</h2>
              <p className="text-gray-200 leading-relaxed mb-6">
                To improve sim-to-real transfer, Isaac Sim provides comprehensive domain randomization. This technique varies simulation parameters during training so that AI models learn to be robust to variations they'll encounter in reality.
              </p>

              <div className="space-y-4 mb-8">
                <div className="bg-black/60 border border-purple-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-purple-300 mb-2">Visual Randomization</h4>
                  <p className="text-gray-300">
                    Randomize lighting intensity, color temperature, and position. Vary textures and materials with different colors, roughness, and metallic properties. Change background scenes and add random decals. This makes vision systems robust to lighting and appearance changes.
                  </p>
                </div>

                <div className="bg-black/60 border border-purple-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-purple-300 mb-2">Physics Randomization</h4>
                  <p className="text-gray-300">
                    Vary object masses, friction coefficients, and restitution (bounciness). Randomize joint damping and stiffness. Add random forces and torques to simulate disturbances. Policies trained with physics randomization transfer better to real hardware.
                  </p>
                </div>

                <div className="bg-black/60 border border-purple-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-purple-300 mb-2">Sensor Randomization</h4>
                  <p className="text-gray-300">
                    Vary camera parameters like field of view, distortion, exposure, and gain. Add different noise models to sensors. Randomize sensor placement within tolerance ranges. This accounts for manufacturing variations and calibration errors.
                  </p>
                </div>

                <div className="bg-black/60 border border-purple-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-purple-300 mb-2">Dynamics Randomization</h4>
                  <p className="text-gray-300">
                    Randomize actuator response, delays, and backlash. Vary link lengths and offsets within tolerances. Add random external forces simulating wind or contact. Makes control policies robust to model uncertainties.
                  </p>
                </div>
              </div>

              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">Integration with ROS 2</h2>
              <p className="text-gray-200 leading-relaxed mb-6">
                Isaac Sim has native ROS 2 integration. You can publish sensor data to ROS topics, subscribe to control commands, use ROS services for simulation control, and even run ROS 2 nodes directly inside Isaac Sim. This seamless integration means your ROS 2 code runs identically in simulation and on real robots.
              </p>

              <div className="bg-pink-900/30 border border-pink-500/50 rounded-lg p-6 my-8">
                <h3 className="text-xl font-semibold text-pink-300 mb-3">Learning Checkpoint</h3>
                <ul className="text-gray-200 space-y-2">
                  <li>✓ Understand Isaac platform components (Sim, ROS, SDK)</li>
                  <li>✓ Know Isaac Sim capabilities and features</li>
                  <li>✓ Can generate synthetic training data</li>
                  <li>✓ Understand domain randomization strategies</li>
                  <li>✓ Familiar with USD scene format</li>
                  <li>✓ Know how to integrate with ROS 2</li>
                </ul>
              </div>
            </div>

            <div className="flex justify-between mt-12 pt-8 border-t border-purple-500/30">
              <Link href="/chapters/week-7" className="text-purple-400 hover:text-purple-300">← Week 7</Link>
              <Link href="/chapters/week-9" className="text-purple-400 hover:text-purple-300">Next: Week 9 →</Link>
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