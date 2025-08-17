import { useState } from "react";
import FileUpload from "@/components/file-upload";

export default function InterviewCopilot() {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);

  const handleFileSelect = (file: File) => {
    setUploadedFile(file);
    // TODO: Process file and generate questions
    console.log("File uploaded:", file.name);
  };

  return (
    <div className="min-h-screen">
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">
            Interview <span className="text-primary-blue">Copilot</span>
          </h2>
          <p className="text-xl text-text-secondary mb-12">
            Upload your resume and get AI-generated interview questions and answers
          </p>

          {/* Upload Area */}
          <FileUpload
            onFileSelect={handleFileSelect}
            acceptedTypes=".pdf,.docx,.txt"
            maxSize={10}
            className="mb-8"
          />

          {/* Sample Questions Preview */}
          <div className="bg-card-bg p-8 rounded-2xl border border-border-color text-left">
            <h4 className="text-xl font-semibold mb-6 text-center">Sample Generated Questions</h4>
            <div className="space-y-6">
              <div className="border-l-4 border-primary-blue pl-4">
                <h5 className="font-semibold text-primary-blue mb-2">Technical Question</h5>
                <p className="text-text-secondary">
                  Can you walk me through your experience with React and how you've used it in your previous projects?
                </p>
              </div>
              <div className="border-l-4 border-accent-blue pl-4">
                <h5 className="font-semibold text-accent-blue mb-2">Behavioral Question</h5>
                <p className="text-text-secondary">
                  Describe a challenging project you worked on and how you overcame the obstacles.
                </p>
              </div>
              <div className="border-l-4 border-primary-blue pl-4">
                <h5 className="font-semibold text-primary-blue mb-2">Experience-Based Question</h5>
                <p className="text-text-secondary">
                  Tell me about your role as a Senior Developer at Tech Solutions Inc. What were your main responsibilities?
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
