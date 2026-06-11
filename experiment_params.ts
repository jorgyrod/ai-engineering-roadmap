import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || '',
});

async function testTemperature(temp: number){
    const response = await client.messages.create({
        model: 'claude-sonnet-4-5',
        max_tokens: 150,
        temperature: temp,
        messages: [{
            role: 'user',
            content: 'Give me three words to describe what a fideicomiso is'
        }]
    });

    const text = response.content[0].type === 'text' ? response.content[0].text : '';

    console.log(` === Temperature ${temp} === `);
    console.log(text);
    console.log(` Tokens used: input=${response.usage.input_tokens}`, `output=${response.usage.output_tokens}`);
}

await testTemperature(0.0); // Deterministic

await testTemperature(0.5); // Balanced

await testTemperature(1.0); // Creative