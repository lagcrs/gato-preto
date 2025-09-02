import { StatusEnum } from '@/modules/appointments/enums'

// é o que entre e o que sai da da API
export default interface CreateAppointmentsDTO {
	pacientId: string,
	tutorId: string,
	date: Date,
	status: StatusEnum
}