const ProjectModal = ({ project, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80">
      <div className="w-full max-w-4xl rounded-xl bg-slate-900 p-8">
        <h2 className="text-3xl font-bold">{project.title}</h2>

        <p className="mt-5 text-slate-400">{project.description}</p>

        <button onClick={onClose} className="primary-btn mt-8">
          Close
        </button>
      </div>
    </div>
  );
};

export default ProjectModal;
