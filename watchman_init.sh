echo "Watchman Init script by Prateek"

echo "Changing /proc/sys/fs/inotify/max_user_watches from 8192 to 999999"
echo 999999 > /proc/sys/fs/inotify/max_user_watches

echo "Changing /proc/sys/fs/inotify/max_user_instances from 128 to 9999"
echo 9999 > /proc/sys/fs/inotify/max_user_instances 

echo "Running watchman watch-project ."
watchman watch-project .

echo "Done"
