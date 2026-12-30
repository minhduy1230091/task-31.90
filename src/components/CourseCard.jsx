function CourseCard({
  course = {
    id: 1,
    title: 'Lập trình Web cơ bản với HTML, CSS & JS',
    teacher: 'Nguyễn Minh Quân',
    duration: '8 tuần',
    level: 'Beginner',
    isFeatured: true,
  },
}) {
  const { id, title, teacher, duration, level, isFeatured } = course;

  return (
    <article
      style={{
        border: '1px solid #d1d5db',
        borderRadius: '8px',
        padding: '16px',
        marginBottom: '12px',
        backgroundColor: '#ffffff',
      }}
    >
      {isFeatured === true && (
        <span
          style={{
            display: 'inline-block',
            padding: '4px 10px',
            marginBottom: '8px',
            fontSize: '12px',
            fontWeight: 'bold',
            color: '#92400e',
            backgroundColor: '#fef3c7',
            borderRadius: '999px',
          }}
        >
          Khóa nổi bật
        </span>
      )}

      <p>
        <strong>Mã khóa học:</strong> {id}
      </p>
      <h3>{title}</h3>
      <p>
        <strong>Giảng viên:</strong> {teacher}
      </p>
      <p>
        <strong>Thời lượng:</strong> {duration}
      </p>
      <p>
        <strong>Trình độ:</strong> {level}
      </p>

      {level === 'Beginner' && (
        <p style={{ color: '#047857', fontWeight: '500' }}>
          Phù hợp cho người mới bắt đầu — có mentor hỗ trợ từ cơ bản
        </p>
      )}
    </article>
  );
}

export default CourseCard;
