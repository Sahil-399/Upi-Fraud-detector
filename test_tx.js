const ENDPOINT = 'http://localhost:5000/api/transaction';

const delay = (ms) => new Promise(res => setTimeout(res, ms));

const sendTx = async (tx, i) => {
    try {
        const response = await fetch(ENDPOINT, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(tx)
        });
        const data = await response.json();
        console.log(`[Tx ${i}] Risk: ${data.risk_level || data.riskScore || 'UNKNOWN'} | Amount: ${tx.amount} | Rules: ${(data.triggered_rules || data.triggeredRules || []).join(', ')}`);
    } catch (e) {
        console.error(`[Tx ${i}] Error sending tx:`, e.message);
    }
    await delay(100);
}

const run = async () => {
    const today = new Date().toISOString().split('T')[0];
    const daytime = `${today}T14:00:00Z`;
    const nighttime = `${today}T02:00:00Z`;

    // Users
    const u1 = "user1_norm";
    const u2 = "user2_vel";
    const u3 = "user3_fraud";
    
    // Devices
    const d1 = "dev_1";
    const d2 = "dev_2";
    const d3 = "dev_3";
    const d_new = "dev_new";

    // Merchants
    const m1 = "merch_1";
    const m2 = "merch_2";

    console.log("Starting Transaction Generation...");

    // 1-3 LOW RISK
    await sendTx({ payer_id: u1, payee_id: m1, amount: 500, timestamp: daytime, location: "India", device_id: d1 }, 1);
    await sendTx({ payer_id: u1, payee_id: m1, amount: 250, timestamp: daytime, location: "India", device_id: d1 }, 2);
    await sendTx({ payer_id: u1, payee_id: m2, amount: 800, timestamp: daytime, location: "India", device_id: d1 }, 3);

    // 4-5 HIGH AMOUNT ONLY
    await sendTx({ payer_id: u1, payee_id: m1, amount: 12000, timestamp: daytime, location: "India", device_id: d1 }, 4);
    await sendTx({ payer_id: u1, payee_id: m2, amount: 55000, timestamp: daytime, location: "India", device_id: d1 }, 5);

    // 6-8 VELOCITY TEST
    await sendTx({ payer_id: u2, payee_id: m1, amount: 2000, timestamp: daytime, location: "India", device_id: d2 }, 6);
    await sendTx({ payer_id: u2, payee_id: m2, amount: 2100, timestamp: daytime, location: "India", device_id: d2 }, 7);
    await sendTx({ payer_id: u2, payee_id: m1, amount: 1900, timestamp: daytime, location: "India", device_id: d2 }, 8);

    // 9-10 NEW MERCHANT + HIGH AMOUNT
    await sendTx({ payer_id: u2, payee_id: "merch_new_1", amount: 15000, timestamp: daytime, location: "India", device_id: d2 }, 9);
    await sendTx({ payer_id: u2, payee_id: "merch_new_2", amount: 25000, timestamp: daytime, location: "India", device_id: d2 }, 10);

    // 11-12 NIGHT TRANSACTIONS
    await sendTx({ payer_id: u3, payee_id: m1, amount: 500, timestamp: nighttime, location: "India", device_id: d3 }, 11);
    await sendTx({ payer_id: u3, payee_id: m2, amount: 1500, timestamp: nighttime, location: "India", device_id: d3 }, 12);

    // 13-14 DEVICE CHANGE + NEW BENEFICIARY
    await sendTx({ payer_id: u1, payee_id: "merch_new_3", amount: 1000, timestamp: daytime, location: "India", device_id: d_new }, 13);
    await sendTx({ payer_id: u2, payee_id: "merch_new_4", amount: 2000, timestamp: daytime, location: "India", device_id: d_new }, 14);

    // 15 FULL FRAUD CASE (CRITICAL)
    await sendTx({ payer_id: "user4_crit", payee_id: "merch_critical_new", amount: 20000, timestamp: nighttime, location: "India", device_id: "dev_critical_new" }, 15);

    console.log("Finished generating 15 transactions.");
};

run();
