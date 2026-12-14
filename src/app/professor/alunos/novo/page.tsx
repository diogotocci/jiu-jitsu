import { StudentForm } from '@/components/student-form';
import { dateInTimeZone } from '@/domain/dates';
import { requireTeacher } from '@/server/session';
import { saveStudent } from '../actions';

export default async function NewStudentPage() {
  await requireTeacher();
  return (
    <section className="section">
      <h1>Novo aluno</h1>
      <StudentForm
        action={saveStudent.bind(null, null)}
        submitLabel="Cadastrar aluno"
        values={{
          name: '',
          nickname: null,
          email: '',
          birthDate: null,
          phone: null,
          emergencyContact: null,
          healthNotes: null,
          belt: 'white',
          degree: 0,
          degreeSince: dateInTimeZone(new Date()),
          cameFromOtherAcademy: false,
        }}
      />
    </section>
  );
}
