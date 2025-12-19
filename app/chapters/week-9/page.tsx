// app/chapters/week-9/page.tsx
'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Week9Chapter() {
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
        body: JSON.stringify({ question: input, selected_text: selectedText, chapter_id: 'week-9' })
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
            <h1 className="text-4xl font-bold text-white mb-6">Week 9: AI-Powered Perception with Isaac ROS</h1>
            
            <div className="prose prose-invert max-w-none">
              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">What is Isaac ROS?</h2>
              <p className="text-gray-200 leading-relaxed mb-6">
                Isaac ROS is a collection of hardware-accelerated ROS 2 packages developed by NVIDIA. These packages leverage NVIDIA GPUs and specialized accelerators (Tensor Cores, Deep Learning Accelerators) to achieve real-time performance for perception tasks that would be too slow on CPU alone. Isaac ROS packages are designed as drop-in replacements for standard ROS packages but run 10-100x faster through GPU acceleration.
              </p>

              <div className="bg-purple-900/30 border border-purple-500/50 rounded-lg p-6 my-8">
                <h3 className="text-xl font-semibold text-purple-300 mb-3">Why Hardware Acceleration Matters</h3>
                <p className="text-gray-200">
                  Modern robots generate massive amounts of sensor data—cameras at 30 fps, LIDAR at 10 Hz, IMUs at 200 Hz. Processing this data in real-time on CPU is impossible for complex algorithms like deep learning inference, dense SLAM, or stereo depth estimation. GPU acceleration makes real-time perception practical on edge devices like Jetson Orin.
                </p>
              </div>

              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">Visual SLAM (VSLAM) with cuVSLAM</h2>
              <p className="text-gray-200 leading-relaxed mb-6">
                Simultaneous Localization and Mapping (SLAM) is the problem of building a map while determining the robot's position within it. Visual SLAM uses camera input instead of LIDAR. Isaac ROS provides cuVSLAM, a GPU-accelerated visual SLAM implementation that runs entirely on CUDA cores for real-time performance even on edge devices.
              </p>

              <div className="space-y-4 mb-8">
                <div className="bg-gradient-to-r from-purple-900/50 to-blue-900/50 border border-purple-500/30 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-purple-300 mb-3">How cuVSLAM Works</h3>
                  <ol className="text-gray-200 space-y-2 ml-4">
                    <li>1. <strong>Feature Detection:</strong> Extracts visual features (corners, edges) from camera images using GPU-accelerated algorithms</li>
                    <li>2. <strong>Feature Tracking:</strong> Matches features between consecutive frames to estimate camera motion</li>
                    <li>3. <strong>Pose Optimization:</strong> Refines camera pose estimate using bundle adjustment on GPU</li>
                    <li>4. <strong>Map Building:</strong> Creates 3D map of visual landmarks (feature points in 3D space)</li>
                    <li>5. <strong>Loop Closure:</strong> Detects when robot returns to previously visited location and corrects accumulated drift</li>
                  </ol>
                </div>

                <div className="bg-black/60 border border-blue-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-blue-300 mb-2">Input Requirements</h4>
                  <p className="text-gray-300 mb-3">cuVSLAM can work with stereo cameras (two synchronized cameras) for better depth perception, or depth cameras (like RealSense) that provide RGB+Depth, or even monocular cameras (single camera) though with reduced accuracy.</p>
                  <p className="text-sm text-gray-400">Best performance: Stereo cameras at 640x480, 30 fps</p>
                </div>

                <div className="bg-black/60 border border-blue-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-blue-300 mb-2">Output Data</h4>
                  <p className="text-gray-300 mb-3">cuVSLAM outputs camera pose (position and orientation), visual odometry (incremental motion), 3D point cloud map of features, and loop closure events. This data feeds into navigation systems for path planning and obstacle avoidance.</p>
                  <p className="text-sm text-gray-400">Update rate: 30 Hz on Jetson Orin, 60 Hz on desktop RTX</p>
                </div>
              </div>

              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">Object Detection with DetectNet</h2>
              <p className="text-gray-200 leading-relaxed mb-6">
                Isaac ROS includes DetectNet for real-time object detection. DetectNet can detect and localize objects in camera images, track objects across frames with unique IDs, estimate 3D position using depth data, and run at 30+ FPS on Jetson hardware. It's based on deep neural networks optimized for edge deployment.
              </p>

              <div className="grid md:grid-cols-2 gap-4 my-8">
                <div className="bg-black/60 border border-green-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-green-300 mb-2">2D Object Detection</h4>
                  <p className="text-gray-300 text-sm mb-3">Detects objects in image space with bounding boxes. Outputs object class (person, car, bottle), confidence score (0-1), and 2D bounding box coordinates. Runs at 30+ fps on Jetson Orin Nano.</p>
                  <p className="text-xs text-gray-400">Models: ResNet, MobileNet, EfficientNet backbones</p>
                </div>

                <div className="bg-black/60 border border-green-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-green-300 mb-2">3D Object Detection</h4>
                  <p className="text-gray-300 text-sm mb-3">Combines RGB detection with depth data to estimate 3D position. Outputs object center in 3D space (x, y, z coordinates). Critical for robotic grasping and manipulation tasks.</p>
                  <p className="text-xs text-gray-400">Requires: RGB-D camera or stereo setup</p>
                </div>

                <div className="bg-black/60 border border-green-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-green-300 mb-2">Object Tracking</h4>
                  <p className="text-gray-300 text-sm mb-3">Maintains unique IDs for detected objects across frames. Predicts object motion using Kalman filters. Enables tracking moving objects like people or vehicles.</p>
                  <p className="text-xs text-gray-400">Handles occlusions and temporary disappearances</p>
                </div>

                <div className="bg-black/60 border border-green-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-green-300 mb-2">Custom Training</h4>
                  <p className="text-gray-300 text-sm mb-3">Pre-trained models detect common objects (COCO dataset). You can train custom models on your specific objects using Transfer Learning or synthetic data from Isaac Sim.</p>
                  <p className="text-xs text-gray-400">Training: TAO Toolkit or PyTorch</p>
                </div>
              </div>

              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">Depth Estimation with ESS</h2>
              <p className="text-gray-200 leading-relaxed mb-6">
                Stereo depth estimation computes distance to every pixel using two cameras. Isaac ROS provides ESS (Edge Stereo System), a GPU-accelerated stereo matching algorithm. ESS creates dense depth maps from stereo camera pairs, running in real-time on Jetson devices. Dense depth is essential for obstacle avoidance, 3D reconstruction, and safe navigation.
              </p>

              <div className="space-y-4 mb-8">
                <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 border border-blue-500/30 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-blue-300 mb-3">Stereo Matching Process</h3>
                  <p className="text-gray-200 mb-3">ESS works by:</p>
                  <ul className="text-gray-300 space-y-2 ml-4">
                    <li>• Rectifying stereo image pair so corresponding points lie on same horizontal line</li>
                    <li>• Computing disparity (pixel offset between left and right images) for each pixel</li>
                    <li>• Converting disparity to depth using camera baseline and focal length</li>
                    <li>• Filtering outliers and filling holes using post-processing</li>
                    <li>• Outputting dense depth map with distance to every pixel</li>
                  </ul>
                </div>

                <div className="bg-black/60 border border-purple-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-purple-300 mb-2">Applications of Dense Depth</h4>
                  <p className="text-gray-300 mb-3">
                    Depth maps enable obstacle avoidance (detect objects in robot's path), 3D reconstruction (build mesh models of environment), point cloud generation (for mapping and localization), and grasp planning (determine object shape and pose for manipulation).
                  </p>
                </div>
              </div>

              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">Image Segmentation with UNET</h2>
              <p className="text-gray-200 leading-relaxed mb-6">
                Semantic segmentation classifies every pixel in an image by category. Isaac ROS provides UNET, a GPU-accelerated segmentation network. UNET provides real-time segmentation for scene understanding, distinguishing terrain types (grass, concrete, gravel), identifying free space for navigation, detecting specific objects or regions, and understanding scene layout and structure.
              </p>

              <div className="space-y-4 mb-8">
                <div className="bg-black/60 border border-orange-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-orange-300 mb-2">Semantic Segmentation</h4>
                  <p className="text-gray-300">Assigns class label to each pixel (sky, road, person, car, building). All pixels of same class get same label. Used for scene understanding and path planning—robot knows which areas are drivable vs obstacles.</p>
                </div>

                <div className="bg-black/60 border border-orange-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-orange-300 mb-2">Instance Segmentation</h4>
                  <p className="text-gray-300">Not only identifies class but also separates individual instances. Example: instead of "person" label, identifies "person_1", "person_2", etc. More complex but enables tracking individual objects.</p>
                </div>

                <div className="bg-black/60 border border-orange-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-orange-300 mb-2">Performance on Edge</h4>
                  <p className="text-gray-300">UNET architecture is optimized for efficiency. Runs at 15-30 fps on Jetson Orin with 640x480 input. Uses TensorRT optimization for maximum speed. Supports both semantic and instance segmentation modes.</p>
                </div>
              </div>

              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">Integration and Deployment</h2>
              <p className="text-gray-200 leading-relaxed mb-6">
                All Isaac ROS packages integrate seamlessly with standard ROS 2 workflows. They subscribe to camera topics, process data on GPU, and publish results to ROS topics that other nodes can consume. This makes it easy to build complete perception pipelines: camera → cuVSLAM → pose estimation → path planning → motor control. Everything runs in real-time on Jetson hardware.
              </p>

              <div className="bg-pink-900/30 border border-pink-500/50 rounded-lg p-6 my-8">
                <h3 className="text-xl font-semibold text-pink-300 mb-3">Learning Checkpoint</h3>
                <ul className="text-gray-200 space-y-2">
                  <li>✓ Understand GPU acceleration benefits for perception</li>
                  <li>✓ Know how cuVSLAM works for visual odometry</li>
                  <li>✓ Can use DetectNet for object detection and tracking</li>
                  <li>✓ Understand stereo depth estimation with ESS</li>
                  <li>✓ Know semantic segmentation with UNET</li>
                  <li>✓ Can integrate Isaac ROS in complete systems</li>
                </ul>
              </div>
            </div>

            <div className="flex justify-between mt-12 pt-8 border-t border-purple-500/30">
              <Link href="/chapters/week-8" className="text-purple-400 hover:text-purple-300">← Week 8</Link>
              <Link href="/chapters/week-10" className="text-purple-400 hover:text-purple-300">Next: Week 10 →</Link>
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