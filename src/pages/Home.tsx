import React from 'react';
import { Link } from 'react-router';
import { 
  FilePlus, 
  Scissors, 
  Minimize, 
  Image as ImageIcon, 
  FileText, 
  File, 
  Type
} from 'lucide-react';
import { ToolDefinition } from '../types';

const tools: ToolDefinition[] = [
  { id: 'merge', name: 'Merge PDF', description: 'Combine multiple PDF files into one single document.', icon: 'FilePlus', category: 'PDF', color: 'red' },
  { id: 'split', name: 'Split PDF', description: 'Separate one page or whole sections for independent use.', icon: 'Scissors', category: 'PDF', color: 'blue' },
  { id: 'compress', name: 'Compress PDF', description: 'Reduce file size without losing quality for easy sharing.', icon: 'Minimize', category: 'PDF', color: 'emerald' },
  { id: 'pdf-to-image', name: 'PDF to Image', description: 'Extract pages into high-quality JPG or PNG formats.', icon: 'ImageIcon', category: 'PDF', color: 'orange' },
  { id: 'word-to-pdf', name: 'Word to PDF', description: 'Make DOCX documents easy to read and uneditable.', icon: 'Type', category: 'PDF', color: 'purple' },
  { id: 'image-to-pdf', name: 'Image to PDF', description: 'Convert pictures and photos into a structured PDF.', icon: 'FileText', category: 'Image', color: 'rose' },
  { id: 'format-swap', name: 'Format Swap', description: 'Change image extensions between WEBP, PNG, and JPG.', icon: 'ImageIcon', category: 'Image', color: 'teal' },
];

const iconMap: Record<string, React.ElementType> = {
  FilePlus, Scissors, Minimize, ImageIcon, FileText, File, Type
};

const colorMap: Record<string, { bg: string, text: string }> = {
  red: { bg: 'bg-red-50', text: 'text-red-600' },
  blue: { bg: 'bg-blue-50', text: 'text-blue-600' },
  emerald: { bg: 'bg-emerald-50', text: 'text-emerald-600' },
  orange: { bg: 'bg-orange-50', text: 'text-orange-600' },
  purple: { bg: 'bg-purple-50', text: 'text-purple-600' },
  rose: { bg: 'bg-rose-50', text: 'text-rose-600' },
  teal: { bg: 'bg-teal-50', text: 'text-teal-600' },
  indigo: { bg: 'bg-indigo-50', text: 'text-indigo-600' },
};

export const Home: React.FC = () => {
  return (
    <div className="h-full flex flex-col">
      <div className="mb-8 flex justify-between items-end flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Document Toolsuite</h1>
          <p className="text-slate-500 text-sm">Select a specialized tool to start processing your files.</p>
        </div>
        <div className="flex gap-2 bg-white p-1 rounded-lg border border-slate-200">
          <button className="px-4 py-1.5 bg-indigo-600 text-white text-xs font-medium rounded-md shadow-sm">PDF Tools</button>
          <button className="px-4 py-1.5 text-slate-600 text-xs font-medium hover:bg-slate-50 rounded-md">Image Tools</button>
          <button className="px-4 py-1.5 text-slate-600 text-xs font-medium hover:bg-slate-50 rounded-md">Converters</button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {tools.map(tool => {
          const IconComponent = iconMap[tool.icon] || File;
          const colors = colorMap[tool.color || 'indigo'];
          return (
            <Link 
              key={tool.id} 
              to={`/tools/${tool.id}`}
              className="bg-white border border-slate-200 rounded-xl p-5 hover:shadow-lg transition-shadow cursor-pointer group"
            >
              <div className={`w-10 h-10 ${colors.bg} ${colors.text} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <IconComponent className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-sm mb-1">{tool.name}</h3>
              <p className="text-[11px] text-slate-500 leading-relaxed">{tool.description}</p>
            </Link>
          )
        })}

        <div className="bg-indigo-600 rounded-xl p-5 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-indigo-700 transition-colors">
          <div className="w-10 h-10 bg-white/20 text-white rounded-full flex items-center justify-center mb-3">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
          </div>
          <h3 className="font-bold text-sm text-white">Custom Flow</h3>
          <p className="text-[10px] text-white/80">Chains multiple tools together automatically.</p>
        </div>
      </div>

      {/* Recent Files Section */}
      <div className="mt-12">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold text-slate-900">Recently Processed</h2>
          <Link to="/dashboard" className="text-xs font-semibold text-indigo-600 hover:underline">View Full Dashboard</Link>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden overflow-x-auto">
          <table className="w-full text-left min-w-[600px]">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="px-6 py-3 text-[10px] font-bold text-slate-400 uppercase">File Name</th>
                <th className="px-6 py-3 text-[10px] font-bold text-slate-400 uppercase">Tool Used</th>
                <th className="px-6 py-3 text-[10px] font-bold text-slate-400 uppercase">Size</th>
                <th className="px-6 py-3 text-[10px] font-bold text-slate-400 uppercase">Date</th>
                <th className="px-6 py-3 text-right text-[10px] font-bold text-slate-400 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-3 text-sm font-medium flex items-center gap-2 text-slate-900">
                  <FileText className="w-4 h-4 text-red-500" />
                  Project_Proposal_v2.pdf
                </td>
                <td className="px-6 py-3">
                  <span className="px-2 py-1 bg-emerald-100 text-emerald-700 text-[10px] font-bold rounded uppercase">Compress</span>
                </td>
                <td className="px-6 py-3 text-xs text-slate-500">1.2 MB</td>
                <td className="px-6 py-3 text-xs text-slate-500">Today</td>
                <td className="px-6 py-3 text-right">
                  <button className="text-indigo-600 hover:text-indigo-900 font-bold text-xs">Download</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
