#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🧠 NeuroScreen AI - Setup Script');
console.log('================================');

// Check if node_modules exists
const nodeModulesPath = path.join(process.cwd(), 'node_modules');
if (!fs.existsSync(nodeModulesPath)) {
  console.log('📦 Installing dependencies...');
  console.log('Run: npm install');
} else {
  console.log('✅ Dependencies already installed');
}

console.log('\n🚀 To start the development server:');
console.log('   npm start');
console.log('\n📱 The app will be available at:');
console.log('   http://localhost:3000');
console.log('\n🎯 Features available:');
console.log('   • Dashboard with animated landing page');
console.log('   • Comprehensive assessment forms');
console.log('   • Speech analysis with voice recording');
console.log('   • Interactive cognitive tests');
console.log('   • Results visualization with charts');
console.log('   • Multilingual support (10+ languages)');
console.log('\n💡 Tips:');
console.log('   • Use Chrome for best voice recording experience');
console.log('   • Enable microphone permissions when prompted');
console.log('   • Try different languages in speech analysis');
console.log('   • Complete all tests for comprehensive results');
console.log('\n🎨 Design highlights:');
console.log('   • Bold black UI with vibrant green accents');
console.log('   • GSAP-powered smooth animations');
console.log('   • Responsive design for all devices');
console.log('   • Professional medical-grade aesthetic');
console.log('\n✨ Enjoy exploring NeuroScreen AI!');


