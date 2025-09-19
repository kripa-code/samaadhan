import { useState } from 'react';
import { useDropzone } from 'react-dropzone';

interface PostFormProps {
  onSubmit: (post: {
    caption: string;
    description: string;
    location: string;
    status: 'open' | 'in-progress' | 'resolved';
    images: string[];
  }) => void;
}

const PostForm: React.FC<PostFormProps> = ({ onSubmit }) => {
  const [caption, setCaption] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [files, setFiles] = useState<File[]>([]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.gif']
    },
    onDrop: (acceptedFiles) => {
      setFiles(acceptedFiles);
    }
  });

  const handleSubmit = () => {
    if (!caption.trim() || !description.trim()) return;
    
    // Convert files to URLs (in a real app, you'd upload to a server)
    const imageUrls = files.map(file => URL.createObjectURL(file));
    
    onSubmit({
      caption: caption.trim(),
      description: description.trim(),
      location: location.trim() || 'Location not specified',
      status: 'open',
      images: imageUrls
    });

    // Reset form
    setCaption('');
    setDescription('');
    setLocation('');
    setFiles([]);
  };

  return (
    <div className="post-form fade-in-up">
      <h3 style={{ marginBottom: '1.5rem', color: '#333' }}>Report a New Issue</h3>
      
      <div {...getRootProps()} className="dropzone">
        <input {...getInputProps()} />
        <div className="dropzone-text">
          {isDragActive ? 'Drop the photos here...' : 'Drag and drop photos here, or click to select files'}
        </div>
        <div className="dropzone-subtext">
          {files.length > 0 ? `${files.length} file(s) selected` : 'JPG, PNG, GIF up to 10MB each'}
        </div>
      </div>

      <div className="form-group">
        <input 
          className="form-input"
          type="text" 
          value={caption} 
          onChange={(e) => setCaption(e.target.value)} 
          placeholder="Issue title (e.g., Pothole on Main Street)"
        />
      </div>

      <div className="form-group">
        <textarea 
          className="form-textarea"
          value={description} 
          onChange={(e) => setDescription(e.target.value)} 
          placeholder="Describe the issue in detail..."
        />
      </div>

      <div className="form-group">
        <input 
          className="form-input"
          type="text" 
          value={location} 
          onChange={(e) => setLocation(e.target.value)} 
          placeholder="Location (e.g., Corner of 5th and Main St)"
        />
      </div>

      <button 
        className="btn btn-primary" 
        onClick={handleSubmit}
        disabled={!caption.trim() || !description.trim()}
        style={{ width: '100%' }}
      >
        🚀 Report Issue
      </button>
    </div>
  );
};

export default PostForm;
