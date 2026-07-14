const CourseForm = ({
  formData,
  setFormData,
  onSubmit,
  submitText = "Save",
}) => {
  const handleChange = (e) => {
    const { name, value } = e.target;

    const handleSubmit = async (e) => {
        e.preventDefault();
        setFormData((prev) => ({
          ...prev,
          [name]: value,
        }));
        try {
          //setError("");
    
          const response = await createUser(formData)
          const data = response.data;
           // console.log("fff",data)
          
          //navigate("/"+data.user?.role);
        } catch (err) {
          setError(
            err?.response?.data?.message ||
              "failed"
          );
        }
      };
  };

  return (
    <div>
      <div className="grade-card">
        <form onSubmit={onSubmit}>
      
        {/* <h3>{isEditing ? "Update Course" : "New Course"}</h3> */}
        
        <div className="mb-5">
          <label htmlFor="title">Title</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title || ""}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-5">
          <label htmlFor="className">Code</label>
          <input
            type="text"
            id="code"
            name="code"
            value={formData.code || ""}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-5">
          <label htmlFor="className">Description</label>
          <input
            type="text"
            id="description"
            name="description"
            value={formData.description || ""}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-5">
          <label htmlFor="className">Duration</label>
          <input
            type="text"
            id="duration"
            name="duration"
            value={formData.duration || ""}
            onChange={handleChange}
            required
          />
        </div>

      <div className="mb-5">
        <label htmlFor="className">Credits</label>
          <input
            type="number"
            id="credits"
            name="credits"
            value={formData.credits || ""}
            onChange={handleChange}
            required
          />
      </div>

        <div className="mb-5">
        <label htmlFor="className">Fee</label>
          <input
            type="number"
            id="fee"
            name="fee"
            value={formData.fee || ""}
            onChange={handleChange}
            required
          />
      </div>

        <button type="submit">{submitText}
          {/* {isEditing ? "Update" : "Submit"} */}
        </button>
      </form>
      </div>
    {/* <form onSubmit={onSubmit}>
      Title:
      <input
        name="title"
        value={formData.title || ""}
        onChange={handleChange}
      />

      <hr />

      Code:
      <input
        name="code"
        value={formData.code || ""}
        onChange={handleChange}
      />

      <hr />

      Description:
      <input
        name="description"
        value={formData.description || ""}
        onChange={handleChange}
      />

      <hr />

      Credits:
      <input
        name="credits"
        type="number"
        value={formData.credits || ""}
        onChange={handleChange}
      />

      <hr />

      Duration:
      <input
        name="duration"
        value={formData.duration || ""}
        onChange={handleChange}
      />

      <hr />

      Fee:
      <input
        name="fee"
        type="number"
        value={formData.fee || ""}
        onChange={handleChange}
      />

      <button type="submit">{submitText}</button> */}
    {/* </form> */}
    </div>
  );
};

export default CourseForm;