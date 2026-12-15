import { StudentForm } from '@/components/student-form';
import { canEditHealth } from '@/domain/roles';
import { dateInTimeZone } from '@/domain/dates';
import { requireStaff } from '@/server/session';
import { saveStudent } from '../actions';

export default async function NewStudentPage() {
  const member = await requireStaff();
  return (
    <section className="section">
      <h1>Novo aluno</h1>
      <StudentForm
        action={saveStudent.bind(null, null)}
        submitLabel="Cadastrar aluno"
        canEditHealth={canEditHealth(member.role)}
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
