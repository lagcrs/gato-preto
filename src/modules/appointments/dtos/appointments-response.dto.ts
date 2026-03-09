import { StatusEnum } from '@/modules/appointments/enums'

export default interface AppointmentsResponseDTO {
	id: number,
	pacientId: string,
	tutorId: string,
	doctorId: string,
	reason: string,
	date: Date,
	status: StatusEnum,
	createdAt: Date
}