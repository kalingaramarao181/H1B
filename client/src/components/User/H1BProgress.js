const H1BProgress = () => {
  const checklist = [
    { name: "Passport Uploaded", done: true },
    { name: "Degree Certificates", done: true },
    { name: "Resume Updated", done: false },
    { name: "LCA Filing", done: false }
  ];

  return (
    <div className="card">
      <h3>H1B Preparation</h3>
      {checklist.map((item, index) => (
        <div key={index} className="check-row">
          <span>{item.name}</span>
          <span className={item.done ? "done" : "pending"}>
            {item.done ? "✔ Done" : "Pending"}
          </span>
        </div>
      ))}
    </div>
  );
};

export default H1BProgress;