
import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  StatusBar,
  Alert,
  AppState,
  Platform,
} from 'react-native';

import * as Location from 'expo-location';
import * as Clipboard from 'expo-clipboard';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@thien_gps_history';

const C = {
  bg: '#081321',
  card: '#122238',
  border: '#28405A',
  blue: '#38BDF8',
  green: '#34D399',
  yellow: '#FBBF24',
  red: '#FB7185',
  white: '#F8FAFC',
  muted: '#9FB2C7',
};

function distanceMeters(a, b) {
  const R = 6371000;
  const rad = (n) => n * Math.PI / 180;
  const dLat = rad(b.latitude - a.latitude);
  const dLon = rad(b.longitude - a.longitude);

  const x =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(rad(a.latitude)) *
      Math.cos(rad(b.latitude)) *
      Math.sin(dLon / 2) ** 2;

  return R * 2 * Math.atan2(
    Math.sqrt(x),
    Math.sqrt(1 - x)
  );
}

function dateText(value) {
  return new Date(value).toLocaleString('vi-VN');
}

function kmText(meters) {
  return (meters / 1000).toFixed(3) + ' km';
}

function message(title, content) {
  if (Platform.OS === 'web') {
    if (typeof window !== 'undefined') {
      window.alert(title + '\n' + content);
    }
  } else {
    Alert.alert(title, content);
  }
}

function ActionButton({ title, onPress, danger, disabled }) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={[
        styles.button,
        danger && styles.dangerButton,
        disabled && styles.disabledButton,
      ]}
    >
      <Text style={styles.buttonText}>{title}</Text>
    </Pressable>
  );
}

function InfoCard({ label, value, color }) {
  return (
    <View style={styles.infoCard}>
      <Text style={styles.label}>{label}</Text>
      <Text
        style={[
          styles.infoValue,
          color ? { color } : null,
        ]}
        numberOfLines={2}
      >
        {value}
      </Text>
    </View>
  );
}

export default function App() {
  const [permission, setPermission] = useState('Chưa kiểm tra');
  const [position, setPosition] = useState(null);
  const [tracking, setTracking] = useState(false);
  const [distance, setDistance] = useState(0);
  const [pointCount, setPointCount] = useState(0);
  const [history, setHistory] = useState([]);
  const [startedAt, setStartedAt] = useState(null);
  const [busy, setBusy] = useState(false);

  const watcher = useRef(null);
  const lastPoint = useRef(null);
  const trackingRef = useRef(false);
  const distanceRef = useRef(0);
  const countRef = useRef(0);
  const startRef = useRef(null);
  const historyRef = useRef([]);

  function stopWatcher() {
    watcher.current?.remove();
    watcher.current = null;
  }

  useEffect(() => {
    async function restore() {
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEY);
        if (saved) {
          const list = JSON.parse(saved);
          if (Array.isArray(list)) {
            historyRef.current = list;
            setHistory(list);
          }
        }
      } catch (error) {
        message('Lỗi dữ liệu', 'Không thể đọc lịch sử hành trình.');
      }
    }

    restore();

    return () => {
      stopWatcher();
      trackingRef.current = false;
    };
  }, []);

  async function requestPermission() {
    try {
      const result =
        await Location.requestForegroundPermissionsAsync();

      if (result.status !== 'granted') {
        setPermission('Đã từ chối');

        message(
          'Chưa có quyền vị trí',
          'Hãy cấp quyền vị trí trong cài đặt thiết bị để dùng GPS.'
        );

        return false;
      }

      setPermission('Đã cấp quyền');
      return true;
    } catch (error) {
      setPermission('Không khả dụng');
      message('Lỗi vị trí', 'Không thể yêu cầu quyền GPS.');
      return false;
    }
  }

  function receivePosition(location) {
    const coords = location.coords;
    const timestamp = location.timestamp || Date.now();

    const point = {
      latitude: coords.latitude,
      longitude: coords.longitude,
      accuracy: coords.accuracy,
      timestamp,
    };

    setPosition(point);

    if (!trackingRef.current) return;

    if (
      typeof point.accuracy === 'number' &&
      point.accuracy > 100
    ) {
      return;
    }

    const previous = lastPoint.current;

    if (!previous) {
      lastPoint.current = point;
      countRef.current += 1;
      setPointCount(countRef.current);
      return;
    }

    const segment = distanceMeters(previous, point);
    const elapsed =
      (point.timestamp - previous.timestamp) / 1000;

    if (segment < 5 || elapsed <= 0) return;

    // Loại bỏ bước nhảy vị trí quá bất thường.
    if (segment / elapsed > 50) return;

    distanceRef.current += segment;
    countRef.current += 1;
    lastPoint.current = point;

    setDistance(distanceRef.current);
    setPointCount(countRef.current);
  }

  async function startWatcher() {
    stopWatcher();

    const subscription =
      await Location.watchPositionAsync(
        {
          accuracy: Location.Accuracy.High,
          timeInterval: 3000,
          distanceInterval: 5,
        },
        receivePosition
      );

    if (trackingRef.current) {
      watcher.current = subscription;
    } else {
      subscription.remove();
    }
  }

  async function getCurrentLocation() {
    setBusy(true);

    try {
      const allowed = await requestPermission();
      if (!allowed) return;

      const result =
        await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.High,
        });

      receivePosition(result);

      message(
        'Đã lấy vị trí',
        'Tọa độ GPS đã được cập nhật.'
      );
    } catch (error) {
      message(
        'Không lấy được GPS',
        'Kiểm tra quyền vị trí và dịch vụ định vị trên thiết bị.'
      );
    } finally {
      setBusy(false);
    }
  }

  async function beginTrip() {
    if (trackingRef.current || busy) return;

    setBusy(true);

    try {
      const allowed = await requestPermission();
      if (!allowed) return;

      const now = Date.now();

      distanceRef.current = 0;
      countRef.current = 0;
      lastPoint.current = null;
      startRef.current = now;
      trackingRef.current = true;

      setDistance(0);
      setPointCount(0);
      setStartedAt(now);
      setTracking(true);

      await startWatcher();
    } catch (error) {
      trackingRef.current = false;
      stopWatcher();
      setTracking(false);

      message(
        'Lỗi theo dõi',
        'Không thể bắt đầu theo dõi vị trí.'
      );
    } finally {
      setBusy(false);
    }
  }

  async function finishTrip() {
    if (!trackingRef.current || busy) return;

    trackingRef.current = false;
    stopWatcher();
    setTracking(false);

    const trip = {
      id: Date.now().toString(),
      start: startRef.current,
      end: Date.now(),
      distance: distanceRef.current,
      points: countRef.current,
    };

    try {
      const next = [trip, ...historyRef.current];
      await AsyncStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(next)
      );

      historyRef.current = next;
      setHistory(next);

      message(
        'Đã lưu hành trình',
        `Quãng đường: ${kmText(trip.distance)}`
      );
    } catch (error) {
      message(
        'Lỗi lưu lịch sử',
        'Hành trình đã kết thúc nhưng không lưu được.'
      );
    }
  }

  // Chỉ theo dõi khi ứng dụng đang hoạt động.
  useEffect(() => {
    const sub = AppState.addEventListener(
      'change',
      async (state) => {
        if (state !== 'active') {
          stopWatcher();
          lastPoint.current = null;
          return;
        }

        if (trackingRef.current && !watcher.current) {
          try {
            await startWatcher();
          } catch (error) {
            message(
              'Lỗi GPS',
              'Không thể tiếp tục theo dõi vị trí.'
            );
          }
        }
      }
    );

    return () => sub.remove();
  }, []);

  async function copyTrip(trip) {
    const content = [
      'THIÊN JOURNEY - GPSApp',
      'Bắt đầu: ' + dateText(trip.start),
      'Kết thúc: ' + dateText(trip.end),
      'Quãng đường: ' + kmText(trip.distance),
      'Số điểm GPS: ' + trip.points,
    ].join('\n');

    try {
      await Clipboard.setStringAsync(content);
      message('Thành công', 'Đã sao chép thông tin hành trình.');
    } catch (error) {
      message('Lỗi Clipboard', 'Không thể sao chép thông tin.');
    }
  }

  const currentCoords = position
    ? {
        latitude: position.latitude.toFixed(6),
        longitude: position.longitude.toFixed(6),
        accuracy:
          position.accuracy == null
            ? 'Không xác định'
            : Math.round(position.accuracy) + ' m',
        time: dateText(position.timestamp),
      }
    : null;

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="light-content" />

      <ScrollView
        contentContainerStyle={styles.container}
      >
        <Text style={styles.eyebrow}>
          RAH LAN THIÊN · GPS TRACKER
        </Text>

        <Text style={styles.title}>
          THIÊN{' '}
          <Text style={{ color: C.blue }}>
            JOURNEY
          </Text>
        </Text>

        <Text style={styles.subtitle}>
          Nhật ký hành trình thông minh · GPSApp
        </Text>

        <View style={styles.statusCard}>
          <Text style={styles.statusTitle}>
            TRẠNG THÁI HỆ THỐNG
          </Text>

          <Text style={styles.statusValue}>
            {tracking
              ? '● Đang ghi hành trình'
              : '● Chưa ghi hành trình'}
          </Text>

          <Text style={styles.statusDetail}>
            Quyền vị trí: {permission}
          </Text>
        </View>

        <Text style={styles.sectionTitle}>
          Vị trí hiện tại
        </Text>

        <View style={styles.grid}>
          <InfoCard
            label="VĨ ĐỘ"
            value={currentCoords?.latitude || '--'}
          />
          <InfoCard
            label="KINH ĐỘ"
            value={currentCoords?.longitude || '--'}
          />
          <InfoCard
            label="ĐỘ CHÍNH XÁC"
            value={currentCoords?.accuracy || '--'}
          />
          <InfoCard
            label="SỐ ĐIỂM GPS"
            value={String(pointCount)}
          />
        </View>

        <View style={styles.timeCard}>
          <Text style={styles.label}>
            THỜI GIAN GHI NHẬN
          </Text>
          <Text style={styles.timeValue}>
            {currentCoords?.time || 'Chưa có dữ liệu'}
          </Text>
        </View>

        <ActionButton
          title={busy ? 'Đang xử lý...' : '⌖ Lấy vị trí hiện tại'}
          onPress={getCurrentLocation}
          disabled={busy || tracking}
        />

        <Text style={styles.sectionTitle}>
          Theo dõi hành trình
        </Text>

        <View style={styles.distanceCard}>
          <Text style={styles.label}>
            TỔNG QUÃNG ĐƯỜNG
          </Text>
          <Text style={styles.distanceValue}>
            {kmText(distance)}
          </Text>
          <Text style={styles.smallText}>
            Bắt đầu:{' '}
            {startedAt
              ? dateText(startedAt)
              : 'Chưa bắt đầu'}
          </Text>
        </View>

        {!tracking ? (
          <ActionButton
            title="▶ Bắt đầu hành trình"
            onPress={beginTrip}
            disabled={busy}
          />
        ) : (
          <ActionButton
            title="■ Kết thúc và lưu hành trình"
            onPress={finishTrip}
            danger
          />
        )}

        <Text style={styles.sectionTitle}>
          Lịch sử hành trình
        </Text>

        {history.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyTitle}>
              Chưa có hành trình
            </Text>

            <Text style={styles.smallText}>
              Bắt đầu ghi GPS và kết thúc để lưu
              hành trình đầu tiên.
            </Text>
          </View>
        ) : (
          history.map((trip, index) => (
            <View key={trip.id} style={styles.tripCard}>
              <View style={styles.tripHeader}>
                <Text style={styles.tripTitle}>
                  Hành trình #{history.length - index}
                </Text>
                <Text style={styles.tripDistance}>
                  {kmText(trip.distance)}
                </Text>
              </View>

              <Text style={styles.smallText}>
                Bắt đầu: {dateText(trip.start)}
              </Text>

              <Text style={styles.smallText}>
                Kết thúc: {dateText(trip.end)}
              </Text>

              <Text style={styles.smallText}>
                Số điểm GPS: {trip.points}
              </Text>

              <Pressable
                style={styles.copyButton}
                onPress={() => copyTrip(trip)}
              >
                <Text style={styles.copyText}>
                  Sao chép hành trình
                </Text>
              </Pressable>
            </View>
          ))
        )}

        <View style={styles.notice}>
          <Text style={styles.noticeTitle}>
            LƯU Ý
          </Text>

          <Text style={styles.smallText}>
            Ứng dụng chỉ theo dõi GPS khi đang hoạt
            động. Quãng đường là số liệu ước tính,
            có thể sai lệch do độ chính xác GPS.
          </Text>

          <Text style={styles.smallText}>
            Khi chuyển ứng dụng xuống nền, GPS tạm
            dừng và tiếp tục khi mở lại.
          </Text>
        </View>

        <Text style={styles.footer}>
          GPSApp · Rah Lan Thiên · CDCNTT18A30
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: C.bg,
  },
  container: {
    padding: 18,
    paddingTop: 40,
    paddingBottom: 60,
    width: '100%',
    maxWidth: 750,
    alignSelf: 'center',
  },
  eyebrow: {
    fontSize: 11,
    color: C.green,
    fontWeight: '800',
    letterSpacing: 1.8,
    marginBottom: 12,
  },
  title: {
    color: C.white,
    fontSize: 31,
    fontWeight: '900',
    marginBottom: 8,
  },
  subtitle: {
    color: C.muted,
    fontSize: 13,
    marginBottom: 24,
  },
  statusCard: {
    backgroundColor: '#183342',
    borderWidth: 1,
    borderColor: C.green,
    borderRadius: 16,
    padding: 20,
    marginBottom: 22,
  },
  statusTitle: {
    color: C.green,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: 12,
  },
  statusValue: {
    color: C.white,
    fontSize: 17,
    fontWeight: '800',
    marginBottom: 10,
  },
  statusDetail: {
    color: C.muted,
    fontSize: 12,
  },
  sectionTitle: {
    color: C.white,
    fontSize: 19,
    fontWeight: '800',
    marginBottom: 14,
    marginTop: 10,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  infoCard: {
    width: '48%',
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: C.border,
    padding: 15,
    borderRadius: 13,
    marginBottom: 12,
  },
  label: {
    color: C.muted,
    fontSize: 11,
    fontWeight: '700',
    marginBottom: 9,
  },
  infoValue: {
    color: C.blue,
    fontSize: 18,
    fontWeight: '900',
  },
  timeCard: {
    backgroundColor: C.card,
    borderColor: C.border,
    borderWidth: 1,
    borderRadius: 13,
    padding: 16,
    marginBottom: 18,
  },
  timeValue: {
    color: C.white,
    fontSize: 13,
    fontWeight: '700',
  },
  button: {
    backgroundColor: '#0E91BC',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    minHeight: 52,
  },
  dangerButton: {
    backgroundColor: '#B83A58',
  },
  disabledButton: {
    opacity: 0.5,
  },
  buttonText: {
    color: C.white,
    fontSize: 15,
    fontWeight: '800',
  },
  distanceCard: {
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 16,
    padding: 22,
    alignItems: 'center',
    marginBottom: 16,
  },
  distanceValue: {
    color: C.green,
    fontSize: 35,
    fontWeight: '900',
    marginBottom: 12,
  },
  smallText: {
    color: C.muted,
    fontSize: 12,
    lineHeight: 20,
    marginBottom: 6,
  },
  emptyCard: {
    backgroundColor: C.card,
    borderColor: C.border,
    borderWidth: 1,
    borderRadius: 15,
    padding: 26,
    alignItems: 'center',
  },
  emptyTitle: {
    color: C.white,
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 9,
  },
  tripCard: {
    backgroundColor: C.card,
    borderColor: C.border,
    borderWidth: 1,
    borderRadius: 15,
    padding: 17,
    marginBottom: 12,
  },
  tripHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 13,
  },
  tripTitle: {
    color: C.white,
    fontSize: 15,
    fontWeight: '800',
  },
  tripDistance: {
    color: C.green,
    fontWeight: '800',
    fontSize: 15,
  },
  copyButton: {
    marginTop: 10,
    backgroundColor: '#183F53',
    padding: 12,
    alignItems: 'center',
    borderRadius: 9,
  },
  copyText: {
    color: C.blue,
    fontSize: 13,
    fontWeight: '800',
  },
  notice: {
    marginTop: 22,
    padding: 17,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: C.border,
    backgroundColor: C.card,
  },
  noticeTitle: {
    color: C.yellow,
    fontWeight: '800',
    fontSize: 11,
    marginBottom: 10,
  },
  footer: {
    color: C.muted,
    fontSize: 11,
    textAlign: 'center',
    marginTop: 26,
  },
});
