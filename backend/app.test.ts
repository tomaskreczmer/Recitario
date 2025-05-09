import request from 'supertest'
import app from './app'

describe('Concert API', () => {
  it('Should return concerts list', async () => {
    const response = await request(app).get('/concerts')
    expect(response.status).toBe(200)
    expect(response.body).toHaveProperty('message')
  })

  it('Should handle concert creation', async () => {
    const newConcert = {
      artist: 'Test Artist',
      date: '2024-03-20',
      description: 'Test Description',
      imageUrl: 'https://example.com/image.jpg'
    }
    const response = await request(app).post('/concerts').send(newConcert)
    expect(response.status).toBe(200)
    expect(response.body).toHaveProperty('message')
    expect(response.body).toHaveProperty('data')
  })
})