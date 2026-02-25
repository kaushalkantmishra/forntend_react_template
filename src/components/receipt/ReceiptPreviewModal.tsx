import { useState, useEffect } from 'react'
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from '@/components/ui/dialog'
import { Button } from '@/components/custom/button'
import { IconDownload, IconPrinter } from '@tabler/icons-react'
import { generateReceiptPDF } from '@/utils/pdfGenerator'
// import logoDark from '@/assets/logo-dark.png' // Assuming this path, will verify

interface Transaction {
    id: string | number;
    transactionRef: string;
    createdAt: string;
    packageName: string;
    packageLimit: number;
    amount: string | number;
    paymentStatus: string;
}

interface ReceiptPreviewModalProps {
    open: boolean;
    onClose: () => void;
    transaction: Transaction | null;
    vendorName: string;
}

export function ReceiptPreviewModal({ open, onClose, transaction, vendorName }: ReceiptPreviewModalProps) {
    const [avatarUrl, setAvatarUrl] = useState('/dak_logo.png')

    if (!transaction) return null;

    const handleDownload = () => {
        generateReceiptPDF(transaction, vendorName);
    };

    const handlePrint = () => {
        window.print();
    };

    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogContent className="max-w-3xl dark:bg-slate-950">
                <DialogHeader>
                    <DialogTitle>Receipt Preview</DialogTitle>
                </DialogHeader>

                <div className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 p-8 rounded-lg shadow-sm border border-slate-200 dark:border-slate-800" id="receipt-content">
                    {/* Header */}
                    <div className="flex justify-between items-start mb-8 border-b border-slate-100 dark:border-slate-800 pb-6">
                        <div>
                            <img src={avatarUrl} alt="Sresth Dakshin" className="h-12 mb-2 dark:brightness-110" />
                            <p className="text-sm text-slate-500 dark:text-slate-400">Messaging Module Receipt</p>
                        </div>
                        <div className="text-right">
                            <h2 className="text-xl font-bold text-slate-800 dark:text-slate-50">RECEIPT</h2>
                            <p className="text-sm text-slate-500 dark:text-slate-400">#{transaction.transactionRef}</p>
                        </div>
                    </div>

                    {/* Bill To & Details */}
                    <div className="flex justify-between mb-8">
                        <div>
                            <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1">Billed To</p>
                            <p className="font-medium text-slate-800 dark:text-slate-200">{vendorName}</p>
                        </div>
                        <div className="text-right">
                            <div className="mb-2">
                                <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1">Date</p>
                                <p className="font-medium text-slate-800 dark:text-slate-200">{new Date(transaction.createdAt).toLocaleDateString()}</p>
                            </div>
                            <div>
                                <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1">Status</p>
                                <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${transaction.paymentStatus === 'COMPLETED' ? 'bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-400' :
                                    transaction.paymentStatus === 'FAILED' ? 'bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-400' :
                                        'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-400'
                                    }`}>
                                    {transaction.paymentStatus}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Table */}
                    <table className="w-full mb-8">
                        <thead>
                            <tr className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700">
                                <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Package Name</th>
                                <th className="text-right py-3 px-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Quantity/Limit</th>
                                <th className="text-right py-3 px-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Amount</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="border-b border-slate-100 dark:border-slate-800">
                                <td className="py-4 px-4 text-sm font-medium text-slate-800 dark:text-slate-200">{transaction.packageName}</td>
                                <td className="py-4 px-4 text-sm text-slate-600 dark:text-slate-400 text-right">{transaction.packageLimit} Messages</td>
                                <td className="py-4 px-4 text-sm font-medium text-slate-800 dark:text-slate-200 text-right">₹{transaction.amount}</td>
                            </tr>
                        </tbody>
                        <tfoot>
                            <tr>
                                <td colSpan={2} className="py-4 px-4 text-sm font-bold text-slate-800 dark:text-slate-50 text-right">Total</td>
                                <td className="py-4 px-4 text-sm font-bold text-slate-800 dark:text-slate-50 text-right">₹{transaction.amount}</td>
                            </tr>
                        </tfoot>
                    </table>

                    {/* Footer */}
                    <div className="text-center text-xs text-slate-400 dark:text-slate-500 mt-12 pt-6 border-t border-slate-100 dark:border-slate-800">
                        <p>This is a computer generated receipt.</p>
                        <p>Sresth Dakshin - Messaging Module</p>
                    </div>
                </div>

                <DialogFooter className="gap-2 sm:gap-0">
                    <Button variant="outline" onClick={onClose}>
                        Close
                    </Button>
                    <Button onClick={handleDownload} className="gap-2">
                        <IconDownload className="h-4 w-4" />
                        Download PDF
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
