package com.berrring.telemetry;

import static org.junit.jupiter.api.Assertions.assertEquals;

import java.util.List;
import org.junit.jupiter.api.Test;

class TelemetryServiceTest {
    @Test
    void detectsBrakingZonesAndPeakLoad() {
        TelemetryService svc = new TelemetryService();
        var summary = svc.analyze(List.of(
            new TelemetryService.Sample(180, 0.2, 0.0, 0),
            new TelemetryService.Sample(130, 1.35, -1.1, 80),
            new TelemetryService.Sample(90, 1.1, -0.4, 40),
            new TelemetryService.Sample(150, 0.3, 0.5, 0),
            new TelemetryService.Sample(110, -1.2, -0.9, 60)
        ));
        assertEquals(180.0, summary.maxSpeedKmh());
        assertEquals(1.35, summary.peakLatG());
        assertEquals(2, summary.brakingZones());
    }
}
