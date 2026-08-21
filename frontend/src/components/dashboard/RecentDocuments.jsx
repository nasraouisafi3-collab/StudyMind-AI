import { Link } from "react-router-dom";
import { FileText } from "lucide-react";

export default function RecentDocuments({ recentDocs = [] }) {
  return (
    <div className="card glass fade-up">

      <div className="card-header">

        <h3>
          📚 Recent Documents
        </h3>

        <Link to="/library">
          View all →
        </Link>

      </div>

      <div className="recent-documents">

        {recentDocs.length === 0 ? (

          <div className="empty-documents">
            <FileText size={32} />

            <p>
              No documents yet.
            </p>

            <Link to="/upload">
              Upload your first PDF →
            </Link>
          </div>

        ) : (

          recentDocs.map((doc) => (

            <Link
              key={doc.id}
              to={`/document/${doc.id}`}
              className="recent-document"
            >

              <div className="recent-icon">
                <FileText size={28} />
              </div>

              <div className="recent-content">

                <h4>
                  {doc.filename
                    ? doc.filename.replace(/\.pdf$/i, "")
                    : "Untitled Document"}
                </h4>

                <p>
                  AI analyzed learning document
                </p>

                <div className="mini-progress">

                  <div
                    className="mini-progress-fill"
                    style={{ width: "70%" }}
                  />

                </div>

              </div>

            </Link>

          ))

        )}

      </div>

    </div>
  );
}