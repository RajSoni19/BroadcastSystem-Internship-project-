import React from 'react';
import ReactCustomTextEditor from 'react-custom-text-editor';

const Description = () => {
  const handleChange = (html) => {
    console.log('Editor content:', html);
  };

  return (
    <div>
      <h2>My Custom Editor</h2>
      <ReactCustomTextEditor
        initialValue="<p>Hello Ritu 🌸</p>"
        placeholder="Start typing here..."
      />
    </div>
  );
};

export default Description;