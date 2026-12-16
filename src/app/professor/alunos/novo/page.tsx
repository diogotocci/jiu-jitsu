import { emptyStudent, StudentForm } from '@/components/student-form';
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
        values={emptyStudent(dateInTimeZone(new Date()))}
      />
    </section>
  );
}
