import { StatusEnum, TypeEnum } from '@/modules/appointments/enums'

// é o que entre e o que sai da da API
// evitar colocar entidade no DTO
export default interface CreateAppointmentsDTO {
	pacientId: string,
	tutorId: string,
	doctorId: string,
	reason: string,
	type: TypeEnum
	date: Date,
	status: StatusEnum
}