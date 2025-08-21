export default function Tools() {
    return (
  <div class="bg-white rounded-3xl shadow-2xl w-full max-w-6xl flex flex-col lg:flex-row overflow-hidden">
    
    <div class="lg:w-1/2 bg-gradient-to-b from-indigo-500 via-purple-500 to-pink-500 p-8 sm:p-12 flex flex-col justify-center gap-6 text-white relative overflow-hidden">
      
      <div class="absolute -top-16 -left-16 w-40 h-40 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-pulse"></div>
      <div class="absolute -bottom-16 -right-16 w-56 h-56 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-pulse"></div>

      <h1 class="text-3xl sm:text-4xl font-bold mb-4">QR Code Generator</h1>

      <div class="flex flex-col gap-4 z-10 relative">
        <label class="font-semibold">Enter URL or Text</label>
        <input type="text" placeholder="https://example.com" 
          class="p-3 sm:p-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-white text-black shadow-sm transition-all duration-300"
        />

        <label class="font-semibold">QR Color</label>
        <input type="color" class="w-24 h-10 rounded-lg cursor-pointer border-0"/>

        <label class="font-semibold">QR Size</label>
        <select class="p-3 rounded-xl text-black">
          <option value="128">128x128</option>
          <option value="256" selected>256x256</option>
          <option value="512">512x512</option>
        </select>
      </div>

      <button class="mt-6 bg-white text-indigo-600 font-bold py-3 rounded-xl shadow-lg hover:scale-105 transform transition-all z-10 relative">
        Generate QR Code
      </button>
    </div>

    <div class="lg:w-1/2 flex flex-col items-center justify-center p-8 sm:p-12 bg-gray-50 relative">
      
      <div class="w-64 sm:w-72 h-64 sm:h-72 bg-gray-200 rounded-xl flex items-center justify-center shadow-inner relative">
        <span class="text-gray-400 text-center px-4">QR Code Preview</span>
        <div class="absolute top-0 left-0 w-full h-full border-4 border-dashed border-gray-300 rounded-xl pointer-events-none"></div>
      </div>

      <div class="flex gap-4 mt-6">
        <button class="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-6 rounded-xl shadow-lg transform hover:scale-105 transition-all">
          Download
        </button>
        <button class="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-6 rounded-xl shadow-lg transform hover:scale-105 transition-all">
          Copy
        </button>
      </div>

    </div>

  </div>
    );
}