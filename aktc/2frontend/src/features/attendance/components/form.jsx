import { useUsers } from "../../users/hooks/useUsers";
import { useCourses } from "../../courses/hooks/useCourses";

const FormPage = ({
  formData,
  setFormData,
  onSubmit,
  isEditing = false,
}) => {
  const { users, loading, error } = useUsers();
  const { courses } = useCourses();
  
  // Only instructors
  const instructors = users.filter(
    (user) => user.role?.toLowerCase() === "instructor"
  );

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  if (loading) return <p>Loading ...</p>;

  if (error) return <p>Unable to load data.</p>;

  return (
    <div className="grade-card">
      <form onSubmit={onSubmit}>
      
        <h3>{isEditing ? "Update Attendance" : "New Attendance"}</h3>

        <div className="mb-5">
          <label htmlFor="course">User: </label>
    
          <select
            id="User"
            name="student"
            value={formData.student || ""}
            onChange={handleChange}
            required
          >
            <option value="">Select User</option>

            {users.map((user) => (
              <option key={user._id} value={user._id}>
                {user.name}
              </option>
            ))}
          </select>
        </div>

        <div className="mb-5">
          <label htmlFor="course">Class: </label>
    
          <select
            id="class"
            name="class"
            value={formData.class || ""}
            onChange={handleChange}
            required
          >
            <option value="">Select Class</option>

            {courses.map((data) => (
              <option key={data._id} value={data._id}>
                {data.title}
              </option>
            ))}
          </select>
        </div>

        <div className="mb-5">
          <label htmlFor="course">Status: </label>
    
          <select
            id="status"
            name="status"
            value={formData.status || ""}
            onChange={handleChange}
            required
          >
            <option value="">Select Status</option>

            <option value="present">Present</option>
            <option value="absent">Absent</option>
            <option value="late">Late</option>
          </select>
        </div>


        <div className="mb-5">
          <label htmlFor="instructor">Marked by: </label>
    
          <select
                id="markedBy"
                name="markedBy"
                value={formData.markedBy || ""}
                onChange={handleChange}
                required
              >
                <option value="">Select an Instructor</option>

                {instructors.map((user) => (
                  <option key={user._id} value={user._id}>
                    {user.name}
                  </option>
                ))}
              </select>
        </div>


        <button type="submit">
          {isEditing ? "Update" : "Submit"}
        </button>
      </form>
    </div>
  );
};

export default FormPage;