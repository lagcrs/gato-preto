import type { StatusEnum, TypeEnum } from '../enums'

// como fica no banco
// usa-se ! quando não tem constructor
export class Appointment {
	id!: string
	pacientId!: string
	tutorId!: string
	doctorId!: string
	reason!: string
	type!: TypeEnum
	date!: Date
	status!: StatusEnum

	createdAt!: Date
	updatedAt!: Date
}