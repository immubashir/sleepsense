'use client';

import { useRef, useState } from 'react';

export default function TrainPage() {
  const [file, setFile] = useState<File | null>(null);
  const [uploadMessage, setUploadMessage] = useState('');
  const [dragActive, setDragActive] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const [manualInput, setManualInput] = useState({
    sleep: '',
    heartRate: '',
    spo2: ''
  });

  const [predicting, setPredicting] = useState(false);
  const [uploading, setUploading] = useState(false);


  const [prediction, setPrediction] = useState<null | {
    gpa: number,
    suggestions: {
      sleep_suggestion: string,
      heart_rate_suggestion: string,
      spo2_suggestion: string
    }
  }>(null);

  const handleManualChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setManualInput(prev => ({ ...prev, [name]: value }));
  };

  const handleManualSubmit = async () => {
    setPredicting(true);
    try {
      const res = await fetch('/api/predict/manual', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sleep: parseFloat(manualInput.sleep),
          heartRate: parseFloat(manualInput.heartRate),
          spo2: parseFloat(manualInput.spo2)
        }),
      });
      const data = await res.json();
  
      // Save prediction to localStorage
      localStorage.setItem("manual_analytics", JSON.stringify({
        avg_sleep: parseFloat(manualInput.sleep),
        avg_hr: parseFloat(manualInput.heartRate),
        avg_spo2: parseFloat(manualInput.spo2),
        gpa: data.gpa,
        suggestions: data.suggestions
      }));
  
      setPrediction(data);
    } catch (err) {
      console.error('Prediction failed:', err);
    } finally {
      setPredicting(false);
    }
  };  
  
  

  const handleDrag = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(e.type === 'dragenter' || e.type === 'dragover');
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    setUploading(true);
    const formData = new FormData();
    formData.append('file', file);
  
    try {
      const res = await fetch('/api/dataset/upload', {
        method: 'POST',
        body: formData,
      });
      const result = await res.json();
      setUploadMessage(result.message || result.error || 'Upload complete!');
    } catch (err) {
      console.error('❌ Upload failed:', err);
      setUploadMessage('Upload failed.');
    } finally {
      setUploading(false);
    }
  };
  
  const [manualAnalyticsData, setManualAnalyticsData] = useState<{
    avg_sleep: number;
    avg_hr: number;
    avg_spo2: number;
    gpa: number;
    suggestions: {
      sleep_suggestion: string;
      heart_rate_suggestion: string;
      spo2_suggestion: string;
    };
  } | null>(null);

 
  
  return (
    <div className="p-8 max-w-4xl mx-auto space-y-10">
      <h1 className="text-3xl font-bold text-white">📊 Upload Dataset to Train Model</h1>
      
      {/* Upload Dropzone */}
      <div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className={`w-full p-8 text-center border-2 border-dashed rounded-lg transition-colors cursor-pointer
          ${dragActive ? 'border-blue-500 bg-blue-100' : 'border-gray-300 bg-white'}
        `}
      >
        <p className="text-gray-700">
          {file ? (
            <>
              ✅ Selected: <strong>{file.name}</strong>
            </>
          ) : (
            '📂 Drag & drop your CSV here or click to choose a file'
          )}
        </p>
        <input
          type="file"
          accept=".csv"
          ref={inputRef}
          className="hidden"
          onChange={handleFileChange}
        />
      </div>

      <div className="flex justify-end">
        <button
          onClick={handleUpload}
          disabled={!file || uploading}
          className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 disabled:opacity-50 cursor-pointer"
        >
          {uploading ? 'Uploading...' : 'Upload & Train'}
        </button>
      </div>

      {uploadMessage && (
        <div className="mt-2 text-md text-green-600 bg-white px-4 py-2 rounded shadow">
          {uploadMessage}
        </div>
      )}

      {/* Manual Prediction */}
      <div className="mt-12 space-y-4 bg-white p-6 rounded-lg shadow text-black">
        <h2 className="text-xl font-bold text-gray-800">✏️ Manual GPA Prediction</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            name="sleep"
            value={manualInput.sleep}
            onChange={handleManualChange}
            type="number"
            placeholder="Avg Sleep (hrs)"
            className="border rounded p-2"
          />
          <input
            name="heartRate"
            value={manualInput.heartRate}
            onChange={handleManualChange}
            type="number"
            placeholder="Heart Rate"
            className="border rounded p-2"
          />
          <input
            name="spo2"
            value={manualInput.spo2}
            onChange={handleManualChange}
            type="number"
            placeholder="SPO2 Level"
            className="border rounded p-2"
          />
        </div>
        <button
          onClick={handleManualSubmit}
          className="mt-2 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50 cursor-pointer"
          disabled={predicting}
        >
          {predicting ? 'Predicting...' : 'Predict'}
        </button>


        {prediction && (
            <div className="mt-4 bg-gray-100 p-4 rounded">
              <p><strong>Predicted GPA:</strong> {prediction.gpa.toFixed(2)}</p>
              <p><strong>Sleep Tip:</strong> {prediction.suggestions.sleep_suggestion}</p>
              <p><strong>Heart Rate Tip:</strong> {prediction.suggestions.heart_rate_suggestion}</p>
              <p><strong>SPO2 Tip:</strong> {prediction.suggestions.spo2_suggestion}</p>

              {/* 🚀 View Analytics Button */}
              <button
                onClick={() => window.location.href = '/dashboard/custom'}
                className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 cursor-pointer"
              >
                View Analytics
              </button>
            </div>
          )} 
      </div>
    </div>
  );
}
