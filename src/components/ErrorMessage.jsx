import React from "react";
import { AlertCircle, RefreshCw, X } from "lucide-react";

function ErrorMessage({ message, onRetry, onClose }) {
  return (
    <div
      className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative flex items-center justify-between"
      role="alert"
    >
      <div className="flex items-center space-x-2">
        <AlertCircle className="h-5 w-5 text-red-500" />
        <span className="font-bold">Error!</span>
        <span className="block sm:inline">{message || "Something went wrong."}</span>
      </div>

      <div className="flex items-center space-x-3">
        {onRetry && (
          <button
            onClick={onRetry}
            className="flex items-center space-x-1 text-red-600 hover:text-red-800 font-medium"
          >
            <RefreshCw className="h-4 w-4" />
            <span>Retry</span>
          </button>
        )}

        {onClose && (
          <button
            onClick={onClose}
            className="text-red-500 hover:text-red-700"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>
    </div>
  );
}

export default ErrorMessage;
