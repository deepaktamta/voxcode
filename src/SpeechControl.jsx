import 'regenerator-runtime/runtime';
import React from 'react';
import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition';

const SpeechControl = ({ onCommand }) => {
  const commands = [
    {
      command: 'print *',
      callback: (text) => onCommand('LOG', text)
    },
    {
      command: 'create function *',
      callback: (name) => onCommand('FUNCTION', name)
    },
    {
      command: 'clear code',
      callback: () => onCommand('CLEAR')
    }
  ];

  const { transcript, listening, browserSupportsSpeechRecognition } = useSpeechRecognition({ commands });

  if (!browserSupportsSpeechRecognition) {
    return <span>No Browser Support</span>;
  }

  return (
    <div style={{ padding: '10px', background: '#333', color: 'white' }}>
      <button onClick={() => SpeechRecognition.startListening({ continuous: true })}>Start</button>
      <button onClick={SpeechRecognition.stopListening}>Stop</button>
      <p>Status: {listening ? 'Listening' : 'Off'} | Heard: {transcript}</p>
    </div>
  );
};

export default SpeechControl;