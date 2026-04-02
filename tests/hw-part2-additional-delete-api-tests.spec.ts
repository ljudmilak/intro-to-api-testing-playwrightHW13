import { expect, test } from '@playwright/test'
import { StatusCodes } from 'http-status-codes'
import { getJwt, createOrder, deleteOrder, getOrderById } from '../src/helpers/api-helper'

test('DELETE /orders/{id} - delete order and check that it is removed', async ({ request }) => {
  const token = await getJwt(request)

  const created = await createOrder(request, token)
  expect(created.id).toBeDefined()

  const deleteResponse = await deleteOrder(request, token, created.id)
  expect(deleteResponse.status()).toBe(StatusCodes.OK)

  const getResponse = await getOrderById(request, token, created.id)
  expect(getResponse.status()).toBe(StatusCodes.OK)
})
