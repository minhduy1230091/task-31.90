import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Devcamp HomePage with MainLayout, FeatureList, and CourseList', () => {
  render(<App />);
  expect(
    screen.getByRole('heading', { level: 1, name: 'Devcamp' })
  ).toBeInTheDocument();
  expect(
    screen.getByRole('heading', { level: 2, name: 'Điểm nổi bật' })
  ).toBeInTheDocument();
  expect(
    screen.getByText('Học nhanh – thực tế – hiệu quả')
  ).toBeInTheDocument();
  expect(screen.getByText('Lộ trình học rõ ràng')).toBeInTheDocument();
  expect(screen.getByText('Thực hành dự án thực tế')).toBeInTheDocument();
  expect(screen.getByText('Mentor hỗ trợ tận tâm')).toBeInTheDocument();
  expect(
    screen.getByRole('heading', { level: 2, name: 'Danh sách khóa học' })
  ).toBeInTheDocument();
});
