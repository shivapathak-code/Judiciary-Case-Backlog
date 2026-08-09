import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { FileText, Download, FolderOpen, Calendar, HardDrive } from 'lucide-react'
import { getRecentDocuments } from '@/api/dashboard.api'
import { TableSkeleton } from '@/components/ui/LoadingScreen'
import { Link } from 'react-router-dom'

export default function DocumentsPage() {
  const { data, isLoading } = useQuery({
    queryKey: ['recent-documents-page'],
    queryFn: getRecentDocuments,
  })

  const docs = data?.data || []

  return (
    <div className="page-container">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold font-display text-slate-800">Documents</h1>
          <p className="text-slate-400 text-sm mt-0.5 font-medium">Browse and manage all uploaded case files & legal records</p>
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="data-table w-full">
            <thead>
              <tr>
                <th>Document Name</th>
                <th>Case Title</th>
                <th>Uploaded Date</th>
                <th>Size / Details</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <TableSkeleton rows={6} cols={5} />
              ) : docs.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-16 text-center">
                    <div className="flex flex-col items-center gap-3 text-slate-400">
                      <FolderOpen className="w-12 h-12 opacity-40" />
                      <p className="font-medium text-slate-600">No documents found in the system</p>
                      <p className="text-xs text-slate-400">Upload documents directly from individual Case Detail pages.</p>
                      <Link to="/cases" className="btn-primary text-sm mt-2">
                        Browse Cases
                      </Link>
                    </div>
                  </td>
                </tr>
              ) : (
                docs.map((doc, i) => (
                  <tr key={doc._id || i}>
                    <td className="font-semibold text-slate-800 text-sm flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0 border border-blue-100">
                        <FileText className="w-4 h-4" />
                      </div>
                      <span className="truncate max-w-xs">{doc.fileName || doc.title || 'Legal Document'}</span>
                    </td>
                    <td>
                      {doc.caseId ? (
                        <Link to={`/cases/${doc.caseId._id || doc.caseId}`} className="text-amber-600 hover:text-amber-700 font-medium text-sm">
                          {doc.caseId.caseTitle || doc.caseTitle || 'View Case'}
                        </Link>
                      ) : (
                        <span className="text-slate-400 text-sm">General</span>
                      )}
                    </td>
                    <td className="text-slate-500 text-xs">
                      {new Date(doc.createdAt || doc.uploadedAt || Date.now()).toLocaleDateString()}
                    </td>
                    <td className="text-slate-400 text-xs font-mono">
                      {doc.fileSize ? `${(doc.fileSize / 1024).toFixed(1)} KB` : 'Cloud File'}
                    </td>
                    <td>
                      {doc.fileUrl ? (
                        <a
                          href={doc.fileUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-secondary text-xs px-3 py-1.5 inline-flex items-center gap-1.5"
                        >
                          <Download className="w-3.5 h-3.5" /> Download
                        </a>
                      ) : (
                        <span className="text-slate-400 text-xs">—</span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  )
}
