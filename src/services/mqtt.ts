import mqtt, { type MqttClient } from 'mqtt'

export function createMqttClient(brokerUrl = 'wss://broker.hivemq.com:8884/mqtt'): MqttClient | null {
  if (typeof window === 'undefined') {
    return null
  }

  try {
    return mqtt.connect(brokerUrl, {
      reconnectPeriod: 4000,
      connectTimeout: 5000,
      clean: true,
    })
  } catch {
    return null
  }
}

export function publishMqttEvent(client: MqttClient | null, topic: string, payload: unknown) {
  if (!client) return
  client.publish(topic, JSON.stringify(payload), { qos: 0 })
}

export function subscribeMqttTopic(client: MqttClient | null, topic: string, onMessage: (payload: string) => void) {
  if (!client) return () => undefined

  client.subscribe(topic)
  client.on('message', (incomingTopic, message) => {
    if (incomingTopic === topic) {
      onMessage(message.toString())
    }
  })

  return () => {
    client.unsubscribe(topic)
  }
}
