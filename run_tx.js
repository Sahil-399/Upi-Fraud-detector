const ENDPOINT = 'http://localhost:5000/api/transaction';

const sendTx = async (tx, index) => {
    try {
        const response = await fetch(ENDPOINT, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(tx)
        });
        const data = await response.json();
        console.log(`[Tx ${index}] Risk: ${data.risk_level || data.riskScore || 'UNKNOWN'} | Amount: ${tx.amount} | Rules: ${(data.triggered_rules || data.triggeredRules || []).join(', ')}`);
    } catch (e) {
        console.error(`[Tx ${index}] Error:`, e.message);
    }
}

const run = async () => {
    const today = new Date().toISOString().split('T')[0];
    const daytime = `${today}T14:00:00.000Z`;
    const nighttime = `${today}T03:00:00.000Z`;

    // 1-3: NORMAL (LOW)
    await sendTx({ payer_id: "user_A", payee_id: "merchant_1", amount: 250, timestamp: daytime, location: "India", device_id: "device_A" }, 1);
    await sendTx({ payer_id: "user_A", payee_id: "merchant_1", amount: 500, timestamp: daytime, location: "India", device_id: "device_A" }, 2);
    await sendTx({ payer_id: "user_A", payee_id: "merchant_1", amount: 750, timestamp: daytime, location: "India", device_id: "device_A" }, 3);

    // 4-5: HIGH AMOUNT
    await sendTx({ payer_id: "user_A", payee_id: "merchant_1", amount: 12500, timestamp: daytime, location: "India", device_id: "device_A" }, 4);
    await sendTx({ payer_id: "user_A", payee_id: "merchant_1", amount: 15000, timestamp: daytime, location: "India", device_id: "device_A" }, 5);

    // 6-8: VELOCITY
    await sendTx({ payer_id: "user_B", payee_id: "merchant_2", amount: 1900, timestamp: daytime, location: "India", device_id: "device_B" }, 6);
    await sendTx({ payer_id: "user_B", payee_id: "merchant_3", amount: 2000, timestamp: daytime, location: "India", device_id: "device_B" }, 7);
    await sendTx({ payer_id: "user_B", payee_id: "merchant_2", amount: 2100, timestamp: daytime, location: "India", device_id: "device_B" }, 8);

    // 9-10: NEW MERCHANT + HIGH
    await sendTx({ payer_id: "user_B", payee_id: "new_merchant_1", amount: 15500, timestamp: daytime, location: "India", device_id: "device_B" }, 9);
    await sendTx({ payer_id: "user_B", payee_id: "new_merchant_2", amount: 18000, timestamp: daytime, location: "India", device_id: "device_B" }, 10);

    // 11-12: NIGHT
    await sendTx({ payer_id: "user_C", payee_id: "merchant_4", amount: 400, timestamp: nighttime, location: "India", device_id: "device_C" }, 11);
    await sendTx({ payer_id: "user_C", payee_id: "merchant_5", amount: 600, timestamp: nighttime, location: "India", device_id: "device_C" }, 12);

    // 13-14: DEVICE CHANGE + NEW MERCHANT
    await sendTx({ payer_id: "user_A", payee_id: "new_merchant_3", amount: 500, timestamp: daytime, location: "India", device_id: "new_device_A" }, 13);
    await sendTx({ payer_id: "user_A", payee_id: "new_merchant_4", amount: 700, timestamp: daytime, location: "India", device_id: "new_device_A" }, 14);

    // 15: FULL FRAUD
    await sendTx({ payer_id: "user_D", payee_id: "fraud_merchant", amount: 20000, timestamp: nighttime, location: "India", device_id: "fraud_device" }, 15);
}

run();
