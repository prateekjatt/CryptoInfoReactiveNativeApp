echo "Watchman Shutdown script by Prateek"

echo "Running watchman watch-del-all"
watchman watch-del-all

echo "Running watchman shutdown-server"
watchman shutdown-server

echo "Done"
