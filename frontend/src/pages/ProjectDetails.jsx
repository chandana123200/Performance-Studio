import Navbar from "../components/layout/Navbar";
import Sidebar from "../components/layout/Sidebar";
import "../styles/Dashboard.css";
import "../styles/Projects.css";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, UploadCloud, File, CheckCircle, Download, Trash2 } from "lucide-react";
import { useState, useEffect } from "react";
import axios from "axios";

function ProjectDetails() {

    const { projectId } = useParams();
    const navigate = useNavigate();

    const [project, setProject] = useState(null);
    const [error, setError] = useState("");

    const [selectedFile, setSelectedFile] = useState(null);
    const [fileError, setFileError] = useState("");
    const [uploading, setUploading] = useState(false);

    const [uploadedFiles, setUploadedFiles] = useState([]);
    const [listError, setListError] = useState("");
    const [loadingFiles, setLoadingFiles] = useState(true);

    const [deleting, setDeleting] = useState(false);


    // View Uploaded HAR Files

    const fetchUploadedFiles = async () => {

        setListError("");
        setLoadingFiles(true);

        try {

            const response = await axios.get(
                `http://localhost:8000/projects/${projectId}/har`,
                {
                    withCredentials: true
                }
            );

            setUploadedFiles(response.data);

        } catch (err) {

            setListError("Failed to load uploaded files");

        } finally {

            setLoadingFiles(false);

        }
    };


    useEffect(() => {

        setProject(null);
        setError("");
        setUploadedFiles([]);

        axios.get(
            `http://localhost:8000/projects/${projectId}`,
            {
                withCredentials: true
            }
        )
            .then((response) => {
                setProject(response.data);
            })
            .catch((err) => {
                setError(
                    err.response?.data?.detail || "Failed to load project"
                );
            });

        fetchUploadedFiles();

    }, [projectId]);


    // Validate Selected File

    const validateFile = (file) => {

        setFileError("");
        setSelectedFile(null);

        if (!file) {
            return;
        }

        if (!file.name.toLowerCase().endsWith(".har")) {
            setFileError("Please select a valid HAR file");
            return;
        }

        if (file.size > 100 * 1024 * 1024) {
            setFileError("File size must not exceed 100 MB");
            return;
        }

        setSelectedFile(file);
    };


    // Browse Files

    const handleFileChange = (e) => {

        const file = e.target.files[0];

        validateFile(file);

        e.target.value = "";
    };


    // Drag and Drop HAR File

    const handleDragOver = (e) => {

        e.preventDefault();

    };


    const handleDrop = (e) => {

        e.preventDefault();

        if (uploading) {
            return;
        }

        if (e.dataTransfer.files.length > 1) {

            setSelectedFile(null);

            setFileError("Please select only one HAR file");

            return;
        }

        const file = e.dataTransfer.files[0];

        validateFile(file);
    };


    // Upload HAR File

    const handleUpload = async () => {

        if (!selectedFile || uploading) {
            return;
        }

        setFileError("");
        setUploading(true);

        const formData = new FormData();

        formData.append("file", selectedFile);

        try {

            const response = await axios.post(
                `http://localhost:8000/projects/${projectId}/har`,
                formData,
                {
                    withCredentials: true
                }
            );

            console.log(response.data);

            alert("HAR file uploaded successfully");

            setSelectedFile(null);

            document.getElementById("har-file").value = "";

            fetchUploadedFiles();

        } catch (err) {

            setFileError(
                err.response?.data?.detail || "Failed to upload HAR file"
            );

        } finally {

            setUploading(false);

        }
    };


    // Download HAR File

    const handleDownload = async (file) => {

        try {

            const response = await axios.get(
                `http://localhost:8000/projects/${projectId}/har/${file.file_id}/download`,
                {
                    withCredentials: true,
                    responseType: "blob"
                }
            );

            const url = URL.createObjectURL(response.data);

            const link = document.createElement("a");

            link.href = url;

            link.download = file.file_name;

            document.body.appendChild(link);

            link.click();

            link.remove();

            setTimeout(() => {
                URL.revokeObjectURL(url);
            }, 1000);

        } catch (err) {

            alert("Failed to download HAR file");

        }
    };


    // Delete HAR File

    const handleDelete = async (file) => {

        if (deleting) {
            return;
        }

        const confirmed = window.confirm(
            `Are you sure you want to delete ${file.file_name}?`
        );

        if (!confirmed) {
            return;
        }

        setDeleting(true);

        try {

            const response = await axios.delete(
                `http://localhost:8000/projects/${projectId}/har/${file.file_id}`,
                {
                    withCredentials: true
                }
            );

            alert(response.data.message);

            await fetchUploadedFiles();

        } catch (err) {

            alert(
                err.response?.data?.detail || "Failed to delete HAR file"
            );

        } finally {

            setDeleting(false);

        }
    };


    return (
        <div>
            <Navbar />

            <div className="dashboard-layout">
                <Sidebar />

                <div className="dashboard-content">

                    <button
                        className="view-project-btn"
                        onClick={() => navigate("/projects")}
                    >
                        <ArrowLeft size={18} />
                        Back to Projects
                    </button>

                    {error ? (
                        <p className="error-message">{error}</p>
                    ) : project ? (
                        <div>
                            <h1>{project.name}</h1>

                            <p>{project.description}</p>

                            <p>Project ID: {project.project_id}</p>

                            {/* HAR File Upload */}

                            <div className="har-upload-section">

                                <h2>Upload Source Files</h2>

                                <p>
                                    Upload HAR files for performance testing
                                </p>

                                <div
                                    className="har-upload-box"
                                    onDragOver={handleDragOver}
                                    onDrop={handleDrop}
                                >

                                    <UploadCloud size={45} />

                                    <h3>Drag & Drop HAR File Here</h3>

                                    <p>or browse files from your computer</p>

                                    <p>Supported file format: .har</p>

                                    <p>Maximum file size: 100 MB</p>

                                    <input
                                        type="file"
                                        id="har-file"
                                        accept=".har"
                                        onChange={handleFileChange}
                                        disabled={uploading}
                                        hidden
                                    />

                                    <label
                                        htmlFor="har-file"
                                        className="browse-file-btn"
                                    >
                                        Browse Files
                                    </label>

                                </div>

                                {fileError && (
                                    <p className="error-message">
                                        {fileError}
                                    </p>
                                )}

                                {selectedFile && (
                                    <div className="selected-file">

                                        <File size={22} />

                                        <span>{selectedFile.name}</span>

                                        <button
                                            className="upload-file-btn"
                                            onClick={handleUpload}
                                            disabled={uploading}
                                        >
                                            {uploading
                                                ? "Uploading..."
                                                : "Upload File"}
                                        </button>

                                    </div>
                                )}

                                {/* Uploaded Files List */}

                                <h3>Uploaded Files</h3>

                                {listError ? (
                                    <p className="error-message">
                                        {listError}
                                    </p>
                                ) : loadingFiles ? (
                                    <p>Loading files...</p>
                                ) : uploadedFiles.length === 0 ? (
                                    <p>No files uploaded yet</p>
                                ) : (
                                    uploadedFiles.map((file) => (

                                        <div
                                            className="selected-file"
                                            key={file.file_id}
                                        >

                                            <File
                                                size={28}
                                                color="#1555D5"
                                            />

                                            <div style={{ flex: 1 }}>

                                                <strong>
                                                    {file.file_name}
                                                </strong>

                                                <p>
                                                    {file.file_type} |
                                                    {" "}{file.file_size} bytes |
                                                    {" "}{file.request_count} requests
                                                </p>

                                            </div>

                                            <CheckCircle
                                                size={22}
                                                color="green"
                                            />

                                            <button
                                                className="upload-file-btn"
                                                onClick={() => handleDownload(file)}
                                                title="Download HAR File"
                                                aria-label={`Download ${file.file_name}`}
                                                disabled={deleting}
                                            >
                                                <Download size={18} />
                                            </button>

                                            <button
                                                className="upload-file-btn"
                                                style={{
                                                    backgroundColor: "#DC2626"
                                                }}
                                                onClick={() => handleDelete(file)}
                                                title="Delete HAR File"
                                                aria-label={`Delete ${file.file_name}`}
                                                disabled={deleting}
                                            >
                                                <Trash2 size={18} />
                                            </button>

                                        </div>

                                    ))
                                )}

                            </div>

                        </div>
                    ) : (
                        <p>Loading project...</p>
                    )}

                </div>
            </div>
        </div>
    );
}

export default ProjectDetails;