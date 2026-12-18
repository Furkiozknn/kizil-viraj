# kullanım: sh test/kilitli.sh "<komut>"  — ortak kilidi alır (en çok ~10 dk bekler), komutu çalıştırır, kilidi bırakır
cd "D:/Claude Code/oyunlar/yaris"
for i in $(seq 1 20); do r=$(node test/kilit.mjs al sonsuz-kosu 540); case "$r" in *ALINDI*) echo "kilit alındı"; sh -c "$1"; node test/kilit.mjs birak sonsuz-kosu; exit 0;; esac; sleep 30; done
echo "kilit alınamadı"
