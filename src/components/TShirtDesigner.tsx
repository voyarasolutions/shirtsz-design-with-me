'use client';

import { useState, useRef, useEffect } from 'react';

interface DesignElement {
  id: string;
  type: 'text' | 'image' | 'shape';
  content: string;
  x: number;
  y: number;
  width: number;
  height: number;
  fontSize?: number;
  fontFamily?: string;
  color?: string;
  backgroundColor?: string;
  rotation?: number;
  isDragging?: boolean;
  dragOffset?: { x: number; y: number };
}

interface TShirtDesignerProps {
  onDesignComplete?: (design: DesignElement[]) => void;
  initialDesign?: DesignElement[];
}

export default function TShirtDesigner({ onDesignComplete, initialDesign = [] }: TShirtDesignerProps) {
  const [designElements, setDesignElements] = useState<DesignElement[]>(initialDesign);
  const [selectedElement, setSelectedElement] = useState<string | null>(null);
  const [activeTool, setActiveTool] = useState<'select' | 'text' | 'image' | 'shape'>('select');
  const [textInput, setTextInput] = useState('');
  const [showTextInput, setShowTextInput] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const canvasRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const fonts = [
    'Inter',
    'Arial',
    'Helvetica',
    'Times New Roman',
    'Georgia',
    'Verdana',
    'Courier New',
    'Impact',
  ];

  const addTextElement = () => {
    if (!textInput.trim()) return;
    
    const newElement: DesignElement = {
      id: Date.now().toString(),
      type: 'text',
      content: textInput,
      x: 100,
      y: 150,
      width: 200,
      height: 50,
      fontSize: 24,
      fontFamily: 'Inter',
      color: '#000000',
      rotation: 0,
    };
    
    setDesignElements([...designElements, newElement]);
    setTextInput('');
    setShowTextInput(false);
    setActiveTool('select');
  };

  const addShapeElement = (shapeType: string) => {
    const newElement: DesignElement = {
      id: Date.now().toString(),
      type: 'shape',
      content: shapeType,
      x: 100,
      y: 125,
      width: 100,
      height: 100,
      backgroundColor: '#3b82f6',
      rotation: 0,
    };
    
    setDesignElements([...designElements, newElement]);
    setActiveTool('select');
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const newElement: DesignElement = {
        id: Date.now().toString(),
        type: 'image',
        content: e.target?.result as string,
        x: 75,
        y: 100,
        width: 150,
        height: 150,
        rotation: 0,
      };
      
      setDesignElements([...designElements, newElement]);
      setActiveTool('select');
    };
    reader.readAsDataURL(file);
  };

  const updateElement = (id: string, updates: Partial<DesignElement>) => {
    setDesignElements(elements =>
      elements.map(el => el.id === id ? { ...el, ...updates } : el)
    );
  };

  const deleteElement = (id: string) => {
    setDesignElements(elements => elements.filter(el => el.id !== id));
    setSelectedElement(null);
  };

  const handleMouseDown = (e: React.MouseEvent, elementId: string) => {
    e.preventDefault();
    e.stopPropagation();
    
    const element = designElements.find(el => el.id === elementId);
    if (!element) return;

    setSelectedElement(elementId);
    setIsDragging(true);
    
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    setDragStart({ x: mouseX, y: mouseY });
    setDesignElements(elements =>
      elements.map(el => 
        el.id === elementId 
          ? { 
              ...el, 
              isDragging: true,
              dragOffset: { x: mouseX - el.x, y: mouseY - el.y }
            }
          : el
      )
    );
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !selectedElement) return;

    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    setDesignElements(elements =>
      elements.map(el => 
        el.id === selectedElement && el.dragOffset
          ? { 
              ...el, 
              x: Math.max(0, Math.min(400 - el.width, mouseX - el.dragOffset.x)),
              y: Math.max(0, Math.min(400 - el.height, mouseY - el.dragOffset.y))
            }
          : el
      )
    );
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    setDesignElements(elements =>
      elements.map(el => ({ ...el, isDragging: false, dragOffset: undefined }))
    );
  };

  const exportDesign = () => {
    if (onDesignComplete) {
      onDesignComplete(designElements);
    }
  };

  const clearDesign = () => {
    setDesignElements([]);
    setSelectedElement(null);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4">
        <h3 className="text-lg font-semibold">T-Shirt Designer</h3>
        <p className="text-sm opacity-90">Create your custom design</p>
      </div>

      <div className="flex h-96">
        {/* Design Tools Sidebar */}
        <div className="w-64 bg-gray-50 border-r border-gray-200 p-4 space-y-4 overflow-y-auto">
          {/* Design Info */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Design Area</label>
            <div className="text-xs text-gray-600 bg-blue-50 p-2 rounded">
              <p>• Full printable area (400×400px)</p>
              <p>• Drag elements anywhere</p>
              <p>• Click to select and edit</p>
              <p>• Elements stay in bounds</p>
            </div>
          </div>

          {/* Design Tools */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Design Tools</label>
            <div className="space-y-2">
              <button
                onClick={() => setActiveTool('select')}
                className={`w-full px-3 py-2 text-sm rounded-md ${
                  activeTool === 'select' 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                }`}
              >
                Select Tool
              </button>
              
              <button
                onClick={() => setShowTextInput(true)}
                className="w-full px-3 py-2 text-sm rounded-md bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
              >
                Add Text
              </button>
              
              <button
                onClick={() => fileInputRef.current?.click()}
                className="w-full px-3 py-2 text-sm rounded-md bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
              >
                Upload Image
              </button>
              
              <div className="grid grid-cols-2 gap-1">
                <button
                  onClick={() => addShapeElement('circle')}
                  className="px-2 py-1 text-xs rounded bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
                >
                  Circle
                </button>
                <button
                  onClick={() => addShapeElement('rectangle')}
                  className="px-2 py-1 text-xs rounded bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
                >
                  Rectangle
                </button>
              </div>
            </div>
          </div>

          {/* Text Input Modal */}
          {showTextInput && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
              <div className="bg-white rounded-lg p-6 w-80">
                <h4 className="text-lg font-semibold mb-4">Add Text</h4>
                <input
                  type="text"
                  value={textInput}
                  onChange={(e) => setTextInput(e.target.value)}
                  placeholder="Enter your text..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-md mb-4"
                  autoFocus
                />
                <div className="flex space-x-2">
                  <button
                    onClick={addTextElement}
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                  >
                    Add Text
                  </button>
                  <button
                    onClick={() => {
                      setShowTextInput(false);
                      setTextInput('');
                    }}
                    className="px-4 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Element Properties */}
          {selectedElement && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Properties</label>
              {(() => {
                const element = designElements.find(el => el.id === selectedElement);
                if (!element) return null;

                return (
                  <div className="space-y-2">
                    {element.type === 'text' && (
                      <>
                        <div>
                          <label className="block text-xs text-gray-600">Font Size</label>
                          <input
                            type="range"
                            min="12"
                            max="72"
                            value={element.fontSize || 24}
                            onChange={(e) => updateElement(element.id, { fontSize: parseInt(e.target.value) })}
                            className="w-full"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-gray-600">Font Family</label>
                          <select
                            value={element.fontFamily || 'Inter'}
                            onChange={(e) => updateElement(element.id, { fontFamily: e.target.value })}
                            className="w-full px-2 py-1 text-xs border border-gray-300 rounded"
                          >
                            {fonts.map(font => (
                              <option key={font} value={font}>{font}</option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs text-gray-600">Text Color</label>
                          <input
                            type="color"
                            value={element.color || '#000000'}
                            onChange={(e) => updateElement(element.id, { color: e.target.value })}
                            className="w-full h-8 border border-gray-300 rounded"
                          />
                        </div>
                      </>
                    )}
                    
                    <div>
                      <label className="block text-xs text-gray-600">Rotation</label>
                      <input
                        type="range"
                        min="0"
                        max="360"
                        value={element.rotation || 0}
                        onChange={(e) => updateElement(element.id, { rotation: parseInt(e.target.value) })}
                        className="w-full"
                      />
                    </div>
                    
                    <button
                      onClick={() => deleteElement(element.id)}
                      className="w-full px-3 py-2 text-sm bg-red-600 text-white rounded-md hover:bg-red-700"
                    >
                      Delete Element
                    </button>
                  </div>
                );
              })()}
            </div>
          )}

          {/* Actions */}
          <div className="pt-4 border-t border-gray-200">
            <div className="space-y-2">
              <button
                onClick={exportDesign}
                className="w-full px-3 py-2 text-sm bg-green-600 text-white rounded-md hover:bg-green-700"
              >
                Export Design
              </button>
              <button
                onClick={clearDesign}
                className="w-full px-3 py-2 text-sm bg-gray-600 text-white rounded-md hover:bg-gray-700"
              >
                Clear All
              </button>
            </div>
          </div>
        </div>

        {/* Design Canvas */}
        <div className="flex-1 p-4 bg-gray-100">
          <div 
            ref={canvasRef}
            className="relative w-full h-full bg-white rounded-lg shadow-inner overflow-hidden cursor-crosshair"
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
          >
            {/* Blank T-Shirt Mockup Background */}
            <div 
              className="absolute inset-0 bg-cover bg-center bg-no-repeat rounded-lg"
              style={{
                backgroundImage: `url('https://unblast.com/wp-content/uploads/2023/10/Blank-T-shirt-Mockup-PSD.jpg')`,
                filter: 'brightness(0.95) contrast(1.05)',
              }}
            />
            
            {/* Design Area Overlay - Full accessible area */}
            <div 
              className="absolute z-10 border-2 border-dashed border-blue-400 bg-blue-50 bg-opacity-20"
              style={{
                left: '25px',
                top: '25px',
                width: '400px',
                height: '400px',
                borderRadius: '8px',
              }}
            >
              {/* Design area label */}
              <div className="absolute -top-6 left-0 text-xs text-blue-600 font-medium bg-white px-2 py-1 rounded">
                Full Design Area (400×400px)
              </div>
              
              {/* Design Elements */}
              {designElements.map((element) => (
                <div
                  key={element.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedElement(element.id);
                  }}
                  onMouseDown={(e) => handleMouseDown(e, element.id)}
                  className={`absolute cursor-move select-none ${
                    selectedElement === element.id ? 'ring-2 ring-blue-500 ring-opacity-50' : ''
                  } ${element.isDragging ? 'z-10' : ''}`}
                  style={{
                    left: element.x,
                    top: element.y,
                    width: element.width,
                    height: element.height,
                    transform: `rotate(${element.rotation || 0}deg)`,
                    fontSize: element.fontSize,
                    fontFamily: element.fontFamily,
                    color: element.color,
                    backgroundColor: element.backgroundColor,
                  }}
                >
                  {element.type === 'text' && (
                    <span className="whitespace-nowrap pointer-events-none">{element.content}</span>
                  )}
                  {element.type === 'image' && (
                    <img
                      src={element.content}
                      alt="Design element"
                      className="w-full h-full object-contain pointer-events-none"
                      draggable={false}
                    />
                  )}
                  {element.type === 'shape' && (
                    <div
                      className="w-full h-full pointer-events-none"
                      style={{
                        borderRadius: element.content === 'circle' ? '50%' : '0%',
                        backgroundColor: element.backgroundColor,
                      }}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleImageUpload}
        className="hidden"
      />
    </div>
  );
}