import FeatureItem from './FeatureItem';

const features = [
  {
    id: 1,
    icon: '🚀',
    title: 'Lộ trình học rõ ràng',
    description:
      'Kiến thức sắp xếp từ cơ bản đến nâng cao, dễ theo dõi từng bước.',
  },
  {
    id: 2,
    icon: '💻',
    title: 'Thực hành dự án thực tế',
    description:
      'Làm bài tập và xây dựng sản phẩm thật xuyên suốt khóa học.',
  },
  {
    id: 3,
    icon: '🤝',
    title: 'Mentor hỗ trợ tận tâm',
    description:
      'Đồng hành giải đáp thắc mắc và định hướng nghề nghiệp cùng học viên.',
  },
];

function FeatureList() {
  return (
    <section style={{ margin: '24px 0' }}>
      <h2>Điểm nổi bật</h2>
      <p>Học nhanh – thực tế – hiệu quả</p>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '12px',
          marginTop: '12px',
        }}
      >
        {features.map((feature) => (
          <FeatureItem key={feature.id} feature={feature} />
        ))}
      </div>
    </section>
  );
}

export default FeatureList;
