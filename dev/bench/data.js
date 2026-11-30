window.BENCHMARK_DATA = {
  "lastUpdate": 1796003754905,
  "repoUrl": "https://github.com/procrastinate-org/procrastinate",
  "entries": {
    "Procrastinate Benchmarks": [
      {
        "commit": {
          "author": {
            "email": "kai.schlamp@gmail.com",
            "name": "Kai Schlamp",
            "username": "medihack"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6d8fc857e7cc68b022328011db7a54a1ce44b856",
          "message": "Merge pull request #1347 from procrastinate-org/benchmark\n\nAdd some very simple benchmarks",
          "timestamp": "2025-03-18T21:20:35+01:00",
          "tree_id": "727c6dd830919de3b93ae81f79feacfe76d6d62e",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/6d8fc857e7cc68b022328011db7a54a1ce44b856"
        },
        "date": 1742331003802,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2616658567821434,
            "unit": "iter/sec",
            "range": "stddev: 0.1152565744897831",
            "extra": "mean: 3.8216678794000076 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.47506395869924734,
            "unit": "iter/sec",
            "range": "stddev: 0.06710144109600152",
            "extra": "mean: 2.104979722600001 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.2341241642285222,
            "unit": "iter/sec",
            "range": "stddev: 0.18981403416270898",
            "extra": "mean: 4.271237884799996 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2630603679021889,
            "unit": "iter/sec",
            "range": "stddev: 0.08168057946557436",
            "extra": "mean: 3.801408809600008 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "89437c3e55488fd4cbab0f79e8b11f774e1d72ee",
          "message": "Merge pull request #1348 from ticosax/marker\n\nAdd missing pytest's marker description",
          "timestamp": "2025-03-20T15:51:35+01:00",
          "tree_id": "e353fe3dec6f37ad3e43f4c17a44bf7adbe4c606",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/89437c3e55488fd4cbab0f79e8b11f774e1d72ee"
        },
        "date": 1742482448853,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.24206059190403414,
            "unit": "iter/sec",
            "range": "stddev: 0.1310508415292861",
            "extra": "mean: 4.131197036800001 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.41989419307428905,
            "unit": "iter/sec",
            "range": "stddev: 0.10387723576494383",
            "extra": "mean: 2.381552344600004 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.2260540559547511,
            "unit": "iter/sec",
            "range": "stddev: 0.18877959943789266",
            "extra": "mean: 4.423720670599994 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.23376518741746832,
            "unit": "iter/sec",
            "range": "stddev: 0.1586201249188444",
            "extra": "mean: 4.277796925399997 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kai.schlamp@gmail.com",
            "name": "Kai Schlamp",
            "username": "medihack"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b1a580059223b9023480fc9a6e44930c1149104c",
          "message": "Merge pull request #1350 from ticosax/revert-1348-marker\n\nRevert \"Add missing pytest's marker description\"",
          "timestamp": "2025-03-21T18:55:06+01:00",
          "tree_id": "727c6dd830919de3b93ae81f79feacfe76d6d62e",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/b1a580059223b9023480fc9a6e44930c1149104c"
        },
        "date": 1742579842157,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2868919953721058,
            "unit": "iter/sec",
            "range": "stddev: 0.13971818595305988",
            "extra": "mean: 3.4856322801999964 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5410401162196153,
            "unit": "iter/sec",
            "range": "stddev: 0.02800110505627549",
            "extra": "mean: 1.8482917810000004 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.26215662542216805,
            "unit": "iter/sec",
            "range": "stddev: 0.12133553093485434",
            "extra": "mean: 3.8145135504000107 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.29028601386472874,
            "unit": "iter/sec",
            "range": "stddev: 0.05489589208847261",
            "extra": "mean: 3.444878334600003 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "eff5503357eef6a4a891e9a3f612fa46afd68229",
          "message": "Merge pull request #1330 from procrastinate-org/renovate/lock-file-maintenance\n\nLock file maintenance",
          "timestamp": "2025-03-22T10:10:04Z",
          "tree_id": "f3a8960f4589bc2c6a47d7b5f3baac5d15de3480",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/eff5503357eef6a4a891e9a3f612fa46afd68229"
        },
        "date": 1742638348468,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2653586730928144,
            "unit": "iter/sec",
            "range": "stddev: 0.17648834102585859",
            "extra": "mean: 3.768484324800005 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.4668544909492173,
            "unit": "iter/sec",
            "range": "stddev: 0.035204956497006994",
            "extra": "mean: 2.1419950314000005 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.2513882897688651,
            "unit": "iter/sec",
            "range": "stddev: 0.0639227290336985",
            "extra": "mean: 3.9779100327999912 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2683362177188724,
            "unit": "iter/sec",
            "range": "stddev: 0.05714533502673422",
            "extra": "mean: 3.7266680156000005 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a8cdeb8ebdfe80698273b70028a841165b5fe49d",
          "message": "Merge pull request #1351 from procrastinate-org/fix-doc\n\ndoc fix",
          "timestamp": "2025-03-22T11:22:09+01:00",
          "tree_id": "9cdef3a985ef3e75c58343d777f3bcf934a32d9a",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/a8cdeb8ebdfe80698273b70028a841165b5fe49d"
        },
        "date": 1742639065926,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.28112922530521384,
            "unit": "iter/sec",
            "range": "stddev: 0.12847085095018168",
            "extra": "mean: 3.557083042200003 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.4998605620467352,
            "unit": "iter/sec",
            "range": "stddev: 0.04292098411476091",
            "extra": "mean: 2.0005579073999913 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.2555860328722867,
            "unit": "iter/sec",
            "range": "stddev: 0.12652022180730443",
            "extra": "mean: 3.9125768680000137 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2790794177329405,
            "unit": "iter/sec",
            "range": "stddev: 0.06033815219751311",
            "extra": "mean: 3.583209425199999 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b547e471091cf01aa1906bb4d6ce015ed5ddca6d",
          "message": "Merge pull request #1354 from procrastinate-org/fix-flaky-test\n\nAdjust sleep times in test_stop_worker_aborts_sync_jobs_past_shutdown_graceful_timeout",
          "timestamp": "2025-03-22T11:52:23+01:00",
          "tree_id": "86a0beb9df99ccfe9022affed124814899889f32",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/b547e471091cf01aa1906bb4d6ce015ed5ddca6d"
        },
        "date": 1742640891462,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.26602756069279726,
            "unit": "iter/sec",
            "range": "stddev: 0.1368010302542491",
            "extra": "mean: 3.759009019199999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.4940313281499021,
            "unit": "iter/sec",
            "range": "stddev: 0.02039635109349924",
            "extra": "mean: 2.0241631310000114 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.24725370984948053,
            "unit": "iter/sec",
            "range": "stddev: 0.09571132821970382",
            "extra": "mean: 4.044428698799971 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.26695873187775004,
            "unit": "iter/sec",
            "range": "stddev: 0.08182409853997542",
            "extra": "mean: 3.7458973264000064 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2f490ea94af261386f5fa1443994bc4721fbffb2",
          "message": "Merge pull request #1353 from procrastinate-org/fix-doc\n\nNew rule for migration naming",
          "timestamp": "2025-03-22T11:54:54+01:00",
          "tree_id": "62025c06ccfadeb55e4ab525517534dc763660fa",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/2f490ea94af261386f5fa1443994bc4721fbffb2"
        },
        "date": 1742641037285,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.26487806748591874,
            "unit": "iter/sec",
            "range": "stddev: 0.1864761055206144",
            "extra": "mean: 3.775322016999996 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.4631974192146499,
            "unit": "iter/sec",
            "range": "stddev: 0.03354491151035513",
            "extra": "mean: 2.158906674599996 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.24963473367134303,
            "unit": "iter/sec",
            "range": "stddev: 0.06963681244043993",
            "extra": "mean: 4.005852812599994 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2581905974406471,
            "unit": "iter/sec",
            "range": "stddev: 0.1476006198604388",
            "extra": "mean: 3.873107734799987 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bd0b15a7ec20974f230095e0197e11c20b6c41e8",
          "message": "Merge pull request #1355 from procrastinate-org/skip-before-version\n\nClean outdated skip-before-version",
          "timestamp": "2025-03-22T12:04:55+01:00",
          "tree_id": "0d0a12cbf2dd2a6560a1e9764f379b0e481673e7",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/bd0b15a7ec20974f230095e0197e11c20b6c41e8"
        },
        "date": 1742641641866,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.26780092907496084,
            "unit": "iter/sec",
            "range": "stddev: 0.16294632967725062",
            "extra": "mean: 3.7341169930000033 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.49359052997628006,
            "unit": "iter/sec",
            "range": "stddev: 0.00923857957686554",
            "extra": "mean: 2.0259707981999897 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.2537057690710642,
            "unit": "iter/sec",
            "range": "stddev: 0.05329002947182022",
            "extra": "mean: 3.9415737516000093 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.26870011737260124,
            "unit": "iter/sec",
            "range": "stddev: 0.08585224025189504",
            "extra": "mean: 3.7216210018000084 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kai.schlamp@gmail.com",
            "name": "Kai Schlamp",
            "username": "medihack"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "eff1c193fb1bbd8dd45d3902d772e1308027bbf6",
          "message": "Merge pull request #1344 from procrastinate-org/worker-heartbeat\n\nAdd heartbeats to detect stalled workers",
          "timestamp": "2025-03-22T16:47:41+01:00",
          "tree_id": "01757a6c49f1bb3595bf91668c6777f097242cc7",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/eff1c193fb1bbd8dd45d3902d772e1308027bbf6"
        },
        "date": 1742658613847,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2558994008799343,
            "unit": "iter/sec",
            "range": "stddev: 0.1323601043692533",
            "extra": "mean: 3.9077856241999998 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.46298338455989246,
            "unit": "iter/sec",
            "range": "stddev: 0.024657182640093957",
            "extra": "mean: 2.159904725199999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.24234901326018904,
            "unit": "iter/sec",
            "range": "stddev: 0.11257233158615047",
            "extra": "mean: 4.126280468599998 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2507077499210117,
            "unit": "iter/sec",
            "range": "stddev: 0.10005132192450165",
            "extra": "mean: 3.9887079690000062 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d1ec4bb319e2e585ef4bac18c9e98b819a426e8f",
          "message": "Merge pull request #1357 from procrastinate-org/renovate/lock-file-maintenance\n\nLock file maintenance",
          "timestamp": "2025-03-24T04:40:25+01:00",
          "tree_id": "385ac541e5d23264b4afb98d57b3015859fb2b5b",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/d1ec4bb319e2e585ef4bac18c9e98b819a426e8f"
        },
        "date": 1742787766593,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.27092564015532644,
            "unit": "iter/sec",
            "range": "stddev: 0.12457488730503116",
            "extra": "mean: 3.6910496896000042 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.50599585741758,
            "unit": "iter/sec",
            "range": "stddev: 0.02645194168912182",
            "extra": "mean: 1.9763007648000097 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.2358710146487249,
            "unit": "iter/sec",
            "range": "stddev: 0.07371354186701094",
            "extra": "mean: 4.239605283799994 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2750843811670013,
            "unit": "iter/sec",
            "range": "stddev: 0.08210730369651727",
            "extra": "mean: 3.6352481946000013 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "670460efe02ed20954d372e1c84da9bda4daa28b",
          "message": "Merge pull request #1359 from procrastinate-org/renovate/all\n\nUpdate all dependencies",
          "timestamp": "2025-03-29T02:01:49Z",
          "tree_id": "86a5b2475da1d9dc04f517490c1550a80cf6e887",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/670460efe02ed20954d372e1c84da9bda4daa28b"
        },
        "date": 1743213866718,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2534427945977694,
            "unit": "iter/sec",
            "range": "stddev: 0.2211945089939948",
            "extra": "mean: 3.9456635631999974 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.417649851657916,
            "unit": "iter/sec",
            "range": "stddev: 0.061631389469486174",
            "extra": "mean: 2.394350185999991 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.22518448874260497,
            "unit": "iter/sec",
            "range": "stddev: 0.15422516940943107",
            "extra": "mean: 4.440803208 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2422593076714399,
            "unit": "iter/sec",
            "range": "stddev: 0.14473266910365293",
            "extra": "mean: 4.12780837859998 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "085935f2083b1aa447d17e97402bcf05d9c2174d",
          "message": "Merge pull request #1360 from procrastinate-org/renovate/all\n\nUpdate pre-commit hook RobertCraigie/pyright-python to v1.1.398",
          "timestamp": "2025-03-29T02:07:17Z",
          "tree_id": "86a5b2475da1d9dc04f517490c1550a80cf6e887",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/085935f2083b1aa447d17e97402bcf05d9c2174d"
        },
        "date": 1743214180256,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.26069795875939467,
            "unit": "iter/sec",
            "range": "stddev: 0.1812606049690227",
            "extra": "mean: 3.8358566547999997 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.4774373817579631,
            "unit": "iter/sec",
            "range": "stddev: 0.056005321568456216",
            "extra": "mean: 2.0945155076000104 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.23140328479429473,
            "unit": "iter/sec",
            "range": "stddev: 0.0834435991863019",
            "extra": "mean: 4.32145983100001 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.26125562232791183,
            "unit": "iter/sec",
            "range": "stddev: 0.10451368887507027",
            "extra": "mean: 3.8276688213999934 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5bfe74f6186f705906361d9a369c79f838161980",
          "message": "Merge pull request #1362 from procrastinate-org/renovate/lock-file-maintenance\n\nLock file maintenance",
          "timestamp": "2025-03-31T02:34:36Z",
          "tree_id": "6aad9534347411e14437618890646d582f1f0924",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/5bfe74f6186f705906361d9a369c79f838161980"
        },
        "date": 1743388623201,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2579202069577491,
            "unit": "iter/sec",
            "range": "stddev: 0.10788738327926589",
            "extra": "mean: 3.8771681048000004 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.4153500198756757,
            "unit": "iter/sec",
            "range": "stddev: 0.0971470853758972",
            "extra": "mean: 2.407607926199989 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.23572401240936353,
            "unit": "iter/sec",
            "range": "stddev: 0.12463918268323644",
            "extra": "mean: 4.242249186999999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.24939895124594533,
            "unit": "iter/sec",
            "range": "stddev: 0.21535406464221019",
            "extra": "mean: 4.009639956400008 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "574528736db87f7c13fdac10dcfe9f7c741e018b",
          "message": "Merge pull request #1366 from procrastinate-org/pre-commit-ci-update-config",
          "timestamp": "2025-04-09T16:04:17+02:00",
          "tree_id": "ae9991e1d876e6473aea7fd7a6e6528559549bd7",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/574528736db87f7c13fdac10dcfe9f7c741e018b"
        },
        "date": 1744207605027,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2559552318393429,
            "unit": "iter/sec",
            "range": "stddev: 0.15474100223266055",
            "extra": "mean: 3.9069332274000033 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.47408925427995235,
            "unit": "iter/sec",
            "range": "stddev: 0.023036182780314027",
            "extra": "mean: 2.109307458400005 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.24372999422773337,
            "unit": "iter/sec",
            "range": "stddev: 0.08648991914940396",
            "extra": "mean: 4.10290084799999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2610497224408406,
            "unit": "iter/sec",
            "range": "stddev: 0.058362110258795744",
            "extra": "mean: 3.830687849999998 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "dd51b6212228b65bc9060df7e8af8e098d50dd9a",
          "message": "Merge pull request #1364 from procrastinate-org/renovate/all\n\nUpdate all dependencies",
          "timestamp": "2025-04-09T14:07:02Z",
          "tree_id": "ffb21fa3fff74fd7b85d028e55697cf61642cd58",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/dd51b6212228b65bc9060df7e8af8e098d50dd9a"
        },
        "date": 1744207759556,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2798716167076122,
            "unit": "iter/sec",
            "range": "stddev: 0.15723490548225932",
            "extra": "mean: 3.573066864599997 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5344383357560739,
            "unit": "iter/sec",
            "range": "stddev: 0.020116299252321355",
            "extra": "mean: 1.8711232579999943 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.25069487373208277,
            "unit": "iter/sec",
            "range": "stddev: 0.0917825929330114",
            "extra": "mean: 3.9889128370000035 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.28258919082527656,
            "unit": "iter/sec",
            "range": "stddev: 0.06341795878260284",
            "extra": "mean: 3.538705769599994 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "355f04980266628c45c54bedbc6f2733bc76daf5",
          "message": "Merge pull request #1369 from procrastinate-org/renovate/all\n\nUpdate all dependencies",
          "timestamp": "2025-04-12T02:34:20Z",
          "tree_id": "101f9f297f7e8b2cb9835374734b188986a4bed8",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/355f04980266628c45c54bedbc6f2733bc76daf5"
        },
        "date": 1744425396431,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.27929428036529924,
            "unit": "iter/sec",
            "range": "stddev: 0.13804032622415163",
            "extra": "mean: 3.580452842400007 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5241714076658304,
            "unit": "iter/sec",
            "range": "stddev: 0.02981750242411373",
            "extra": "mean: 1.9077728876000037 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.2622644488742271,
            "unit": "iter/sec",
            "range": "stddev: 0.05888714182807802",
            "extra": "mean: 3.8129453087999936 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.28051824021150534,
            "unit": "iter/sec",
            "range": "stddev: 0.047795795051412245",
            "extra": "mean: 3.564830576600008 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3e10ca3f2c5310c5164b6e6129b76309fdc185d9",
          "message": "Merge pull request #1370 from procrastinate-org/renovate/all\n\nUpdate pre-commit hook RobertCraigie/pyright-python to v1.1.399",
          "timestamp": "2025-04-12T02:39:39Z",
          "tree_id": "101f9f297f7e8b2cb9835374734b188986a4bed8",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/3e10ca3f2c5310c5164b6e6129b76309fdc185d9"
        },
        "date": 1744425726608,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.27146355105369235,
            "unit": "iter/sec",
            "range": "stddev: 0.12461058195963624",
            "extra": "mean: 3.6837357947999863 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.4722647061057065,
            "unit": "iter/sec",
            "range": "stddev: 0.03657668862829765",
            "extra": "mean: 2.1174565599999995 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.25488548093064906,
            "unit": "iter/sec",
            "range": "stddev: 0.06884757374659393",
            "extra": "mean: 3.9233305731999963 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2672957632404307,
            "unit": "iter/sec",
            "range": "stddev: 0.12821914590071715",
            "extra": "mean: 3.741174150600011 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d6d1fcadbfcef8e76919b9b222748f2927f3ea53",
          "message": "Merge pull request #1372 from procrastinate-org/renovate/all\n\nUpdate all dependencies",
          "timestamp": "2025-04-19T01:28:56Z",
          "tree_id": "95cd8dad8297ad5b27d38db361bfe02ca755b76c",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/d6d1fcadbfcef8e76919b9b222748f2927f3ea53"
        },
        "date": 1745026278928,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2614456358591323,
            "unit": "iter/sec",
            "range": "stddev: 0.17212525182516963",
            "extra": "mean: 3.824886947200002 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.4848132179953595,
            "unit": "iter/sec",
            "range": "stddev: 0.031092403922060308",
            "extra": "mean: 2.062650032799996 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.24743774793659143,
            "unit": "iter/sec",
            "range": "stddev: 0.07223963727959123",
            "extra": "mean: 4.041420552600004 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.259847873354508,
            "unit": "iter/sec",
            "range": "stddev: 0.10032785920144316",
            "extra": "mean: 3.848405557800004 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kai.schlamp@gmail.com",
            "name": "Kai Schlamp",
            "username": "medihack"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "072da20ff679b1860ae0fbb3bca6547340d0a65a",
          "message": "Merge pull request #1377 from procrastinate-org/fix-sync-pre-commit\n\nFix sync-pre-commit",
          "timestamp": "2025-05-02T18:59:59+02:00",
          "tree_id": "d7a35b57b5ee0084744ac4ec1173d925878557e7",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/072da20ff679b1860ae0fbb3bca6547340d0a65a"
        },
        "date": 1746205345765,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.25079257770173274,
            "unit": "iter/sec",
            "range": "stddev: 0.20940987602459984",
            "extra": "mean: 3.987358833199994 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.4598904145361265,
            "unit": "iter/sec",
            "range": "stddev: 0.09943623663496895",
            "extra": "mean: 2.174431056599997 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.24530234259050876,
            "unit": "iter/sec",
            "range": "stddev: 0.13049968711867682",
            "extra": "mean: 4.076601916800007 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2567770168964415,
            "unit": "iter/sec",
            "range": "stddev: 0.11956254939828312",
            "extra": "mean: 3.8944295407999903 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3fcc4e3231fa3b6bd01e2596fca6f39400ed8519",
          "message": "Merge pull request #1373 from procrastinate-org/renovate/all\n\nUpdate all dependencies",
          "timestamp": "2025-05-02T17:04:43Z",
          "tree_id": "85affe611216725dc737adebf2fab318def6e18a",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/3fcc4e3231fa3b6bd01e2596fca6f39400ed8519"
        },
        "date": 1746205637801,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2491076095045563,
            "unit": "iter/sec",
            "range": "stddev: 0.1618606568785504",
            "extra": "mean: 4.014329397599994 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.43884267245906156,
            "unit": "iter/sec",
            "range": "stddev: 0.047677772615233795",
            "extra": "mean: 2.278720969400001 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.22644144147297213,
            "unit": "iter/sec",
            "range": "stddev: 0.15408073084490245",
            "extra": "mean: 4.416152774399995 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.24957320595861282,
            "unit": "iter/sec",
            "range": "stddev: 0.0767596924357842",
            "extra": "mean: 4.006840382399991 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "916ba8d1734fb0c39aa3da9b3eb096dd1745935c",
          "message": "Merge pull request #1374 from procrastinate-org/renovate/major-all\n\nUpdate astral-sh/setup-uv action to v6",
          "timestamp": "2025-05-02T19:06:23+02:00",
          "tree_id": "fd89b4fa09ea66cd18e30fbbdffbffa5cc6dbfc0",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/916ba8d1734fb0c39aa3da9b3eb096dd1745935c"
        },
        "date": 1746205736002,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.24107365667662006,
            "unit": "iter/sec",
            "range": "stddev: 0.10862188247671724",
            "extra": "mean: 4.148109809199997 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.40478916786557134,
            "unit": "iter/sec",
            "range": "stddev: 0.07742767448761118",
            "extra": "mean: 2.4704218378000062 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.22198784965070734,
            "unit": "iter/sec",
            "range": "stddev: 0.21247432208689127",
            "extra": "mean: 4.504751055399998 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.24094488851874607,
            "unit": "iter/sec",
            "range": "stddev: 0.10320615724969305",
            "extra": "mean: 4.150326683199995 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7f82ec4da989e35d2e168334e76ce1c38b0dd4b7",
          "message": "Merge pull request #1379 from procrastinate-org/renovate/all\n\nUpdate pre-commit hook RobertCraigie/pyright-python to v1.1.400",
          "timestamp": "2025-05-03T02:33:08Z",
          "tree_id": "fd89b4fa09ea66cd18e30fbbdffbffa5cc6dbfc0",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/7f82ec4da989e35d2e168334e76ce1c38b0dd4b7"
        },
        "date": 1746239735962,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.26608138801441233,
            "unit": "iter/sec",
            "range": "stddev: 0.11963729306528881",
            "extra": "mean: 3.7582485849999956 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.484102851727383,
            "unit": "iter/sec",
            "range": "stddev: 0.02537736456200896",
            "extra": "mean: 2.0656767387999992 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.2502050634912848,
            "unit": "iter/sec",
            "range": "stddev: 0.07884400133816946",
            "extra": "mean: 3.9967216731999997 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.260652729838817,
            "unit": "iter/sec",
            "range": "stddev: 0.19392646396050645",
            "extra": "mean: 3.8365222594000157 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4231a19b96a57fdac02d2f140d6f88bae334726a",
          "message": "Merge pull request #1365 from procrastinate-org/renovate/lock-file-maintenance\n\nLock file maintenance",
          "timestamp": "2025-05-04T14:13:00+02:00",
          "tree_id": "a1be351ec8edcebe69e42eac5e3eb8ede52e40bf",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/4231a19b96a57fdac02d2f140d6f88bae334726a"
        },
        "date": 1746360928980,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.253993330486262,
            "unit": "iter/sec",
            "range": "stddev: 0.14955079682481628",
            "extra": "mean: 3.937111254399997 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.47419698665238647,
            "unit": "iter/sec",
            "range": "stddev: 0.010786919156826946",
            "extra": "mean: 2.10882824680001 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.2211383073246403,
            "unit": "iter/sec",
            "range": "stddev: 0.14747880650685455",
            "extra": "mean: 4.522056861600004 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2384713645908347,
            "unit": "iter/sec",
            "range": "stddev: 0.10684497339843099",
            "extra": "mean: 4.193375593400003 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3597485f202921e89797ef424eddeeb5ff707af2",
          "message": "Merge pull request #1383 from procrastinate-org/renovate/lock-file-maintenance\n\nLock file maintenance",
          "timestamp": "2025-05-04T12:21:35Z",
          "tree_id": "a11d604d69024f453706fa40f837a8a70272df6e",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/3597485f202921e89797ef424eddeeb5ff707af2"
        },
        "date": 1746361446014,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2562753740285217,
            "unit": "iter/sec",
            "range": "stddev: 0.11652375795890757",
            "extra": "mean: 3.9020526407999965 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.46575365072287267,
            "unit": "iter/sec",
            "range": "stddev: 0.03933561080265417",
            "extra": "mean: 2.1470577813999965 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.24196558975650587,
            "unit": "iter/sec",
            "range": "stddev: 0.051083258514661126",
            "extra": "mean: 4.132819054999999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.24959477377456774,
            "unit": "iter/sec",
            "range": "stddev: 0.13294885297831013",
            "extra": "mean: 4.006494146 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cd852adf9456b3f43b2477b64900cb69f2e64751",
          "message": "Merge pull request #1384 from procrastinate-org/renovate/lock-file-maintenance\n\nLock file maintenance",
          "timestamp": "2025-05-05T03:37:27Z",
          "tree_id": "50d2df430ac72c9986d7f042c98535e2d58def24",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/cd852adf9456b3f43b2477b64900cb69f2e64751"
        },
        "date": 1746416406160,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2403034448782903,
            "unit": "iter/sec",
            "range": "stddev: 0.07512474397767237",
            "extra": "mean: 4.16140517880001 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.39688895071607316,
            "unit": "iter/sec",
            "range": "stddev: 0.09062063793726272",
            "extra": "mean: 2.519596472000001 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.21575234700943594,
            "unit": "iter/sec",
            "range": "stddev: 0.16175827561370434",
            "extra": "mean: 4.634943785600001 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.24242931893531985,
            "unit": "iter/sec",
            "range": "stddev: 0.129396878879713",
            "extra": "mean: 4.12491362180001 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kai.schlamp@gmail.com",
            "name": "Kai Schlamp",
            "username": "medihack"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "daedad09923b7e32542908356c2c29292f62f4bc",
          "message": "Merge pull request #1378 from procrastinate-org/add_django_worker_model\n\nAdd a Django model for the worker",
          "timestamp": "2025-05-05T08:58:43+02:00",
          "tree_id": "817c9f76cc8c436e3dbe08212f10d54351375c20",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/daedad09923b7e32542908356c2c29292f62f4bc"
        },
        "date": 1746428464825,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2697680626808448,
            "unit": "iter/sec",
            "range": "stddev: 0.11362032706051893",
            "extra": "mean: 3.7068880209999975 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5080094992574335,
            "unit": "iter/sec",
            "range": "stddev: 0.02478227367660229",
            "extra": "mean: 1.9684671280000032 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.24709895492009987,
            "unit": "iter/sec",
            "range": "stddev: 0.023173983628475885",
            "extra": "mean: 4.046961673000004 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2725330945227133,
            "unit": "iter/sec",
            "range": "stddev: 0.050109296958396",
            "extra": "mean: 3.6692791448000035 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9664150fce1a533818803799a4f7423b5755b413",
          "message": "Merge pull request #1371 from philherbert/patch-1",
          "timestamp": "2025-05-05T16:31:59+02:00",
          "tree_id": "e11cdaeaf8d60158588c32c6e997a86a43e5682a",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/9664150fce1a533818803799a4f7423b5755b413"
        },
        "date": 1746455673361,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.25090660841301304,
            "unit": "iter/sec",
            "range": "stddev: 0.05729365722044364",
            "extra": "mean: 3.9855466793999996 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.46166657547628515,
            "unit": "iter/sec",
            "range": "stddev: 0.05417724368534785",
            "extra": "mean: 2.1660654097999954 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.23648992848074904,
            "unit": "iter/sec",
            "range": "stddev: 0.04325023672961858",
            "extra": "mean: 4.2285098837999895 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2505211864934943,
            "unit": "iter/sec",
            "range": "stddev: 0.10180801352254362",
            "extra": "mean: 3.9916783645999887 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kai.schlamp@gmail.com",
            "name": "Kai Schlamp",
            "username": "medihack"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c85e74a6e0f709f828996dd5b166ba0c1bd4988b",
          "message": "Merge pull request #1382 from procrastinate-org/batch-defer\n\nAllow to batch defer multiple jobs at once",
          "timestamp": "2025-05-09T20:51:15+02:00",
          "tree_id": "efc0a0411415678c3d550c609c6753a724f2e9b5",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/c85e74a6e0f709f828996dd5b166ba0c1bd4988b"
        },
        "date": 1746816903975,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.25376864462454274,
            "unit": "iter/sec",
            "range": "stddev: 0.12634205800152778",
            "extra": "mean: 3.9405971588 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.463316336348979,
            "unit": "iter/sec",
            "range": "stddev: 0.01900497241122303",
            "extra": "mean: 2.1583525586000065 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3482805019619729,
            "unit": "iter/sec",
            "range": "stddev: 0.2247290360398696",
            "extra": "mean: 2.8712488766000037 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5689938406717157,
            "unit": "iter/sec",
            "range": "stddev: 0.2293563910951611",
            "extra": "mean: 1.757488268800006 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.23498893846368946,
            "unit": "iter/sec",
            "range": "stddev: 0.1256311364940607",
            "extra": "mean: 4.255519457800011 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2513730703966135,
            "unit": "iter/sec",
            "range": "stddev: 0.18916718549804193",
            "extra": "mean: 3.9781508752000034 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.32087593863748637,
            "unit": "iter/sec",
            "range": "stddev: 0.07699797078066975",
            "extra": "mean: 3.116469262999999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.30991571462432244,
            "unit": "iter/sec",
            "range": "stddev: 0.1346808230536127",
            "extra": "mean: 3.2266837491999807 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kai.schlamp@gmail.com",
            "name": "Kai Schlamp",
            "username": "medihack"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "14d16521a9e3f647915cae2c6ab34192ce975b03",
          "message": "Merge pull request #1386 from procrastinate-org/discussions_benchmarks\n\nAdd a section about benchmarks to the discussions",
          "timestamp": "2025-05-09T21:10:55+02:00",
          "tree_id": "d11128383d5a476f3770d3e16b44bf6d76e61e1f",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/14d16521a9e3f647915cae2c6ab34192ce975b03"
        },
        "date": 1746818072858,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2633868364111495,
            "unit": "iter/sec",
            "range": "stddev: 0.11815896438249592",
            "extra": "mean: 3.796696955799985 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.48828068399495256,
            "unit": "iter/sec",
            "range": "stddev: 0.038366372070551574",
            "extra": "mean: 2.0480023739999864 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3600060512265123,
            "unit": "iter/sec",
            "range": "stddev: 0.19269793881496494",
            "extra": "mean: 2.7777310870000065 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5910489593247016,
            "unit": "iter/sec",
            "range": "stddev: 0.19658202586271709",
            "extra": "mean: 1.69190721719998 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.2442784365526221,
            "unit": "iter/sec",
            "range": "stddev: 0.0791137909646621",
            "extra": "mean: 4.093689210200023 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2646135179616088,
            "unit": "iter/sec",
            "range": "stddev: 0.06865313287322022",
            "extra": "mean: 3.7790964259999895 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3129287954541339,
            "unit": "iter/sec",
            "range": "stddev: 0.14416850755737015",
            "extra": "mean: 3.1956151512000135 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.3307762418393517,
            "unit": "iter/sec",
            "range": "stddev: 0.04472642971329383",
            "extra": "mean: 3.0231917335999925 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c9a1c69175c35ea4a2393f5858061045d56d028c",
          "message": "Merge pull request #1387 from procrastinate-org/renovate/all\n\nUpdate all dependencies",
          "timestamp": "2025-05-10T03:12:04Z",
          "tree_id": "84010456c91f5af18c799c4830de299ee8e19ed6",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/c9a1c69175c35ea4a2393f5858061045d56d028c"
        },
        "date": 1746846959454,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2540539187301056,
            "unit": "iter/sec",
            "range": "stddev: 0.11744775251493315",
            "extra": "mean: 3.936172309400001 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.44841678917386707,
            "unit": "iter/sec",
            "range": "stddev: 0.02714121523885314",
            "extra": "mean: 2.230068151199987 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3443415787742265,
            "unit": "iter/sec",
            "range": "stddev: 0.23770529482568575",
            "extra": "mean: 2.9040930914 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.548554327839759,
            "unit": "iter/sec",
            "range": "stddev: 0.20888236781179173",
            "extra": "mean: 1.8229734946000007 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.22690316705229754,
            "unit": "iter/sec",
            "range": "stddev: 0.14584360092154813",
            "extra": "mean: 4.407166338800005 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.23951893096770982,
            "unit": "iter/sec",
            "range": "stddev: 0.1568456936217904",
            "extra": "mean: 4.175035334200004 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3079855761255579,
            "unit": "iter/sec",
            "range": "stddev: 0.10153889346044288",
            "extra": "mean: 3.2469053017999956 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.3004603763133273,
            "unit": "iter/sec",
            "range": "stddev: 0.07889703145426961",
            "extra": "mean: 3.328225878799992 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f5dc1f555826652ce4c6fb1f7f163cf4a9430efe",
          "message": "Merge pull request #1388 from procrastinate-org/fix-json",
          "timestamp": "2025-05-10T15:42:32+02:00",
          "tree_id": "73fc57eb5ea2e1bdc2eb72cae4ffe6720acf65ae",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/f5dc1f555826652ce4c6fb1f7f163cf4a9430efe"
        },
        "date": 1746884770626,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.26285584103039533,
            "unit": "iter/sec",
            "range": "stddev: 0.08655295765297594",
            "extra": "mean: 3.8043666675999988 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.49574544639700424,
            "unit": "iter/sec",
            "range": "stddev: 0.021223939442104434",
            "extra": "mean: 2.0171642669999983 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3255033915223041,
            "unit": "iter/sec",
            "range": "stddev: 0.10733074426735707",
            "extra": "mean: 3.072164610400006 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.584535346226406,
            "unit": "iter/sec",
            "range": "stddev: 0.23089456624691357",
            "extra": "mean: 1.7107605322000041 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.24370329995181966,
            "unit": "iter/sec",
            "range": "stddev: 0.18928253958765553",
            "extra": "mean: 4.103350263199968 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2641251159765788,
            "unit": "iter/sec",
            "range": "stddev: 0.08466770552079948",
            "extra": "mean: 3.7860844710000037 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3106792594620619,
            "unit": "iter/sec",
            "range": "stddev: 0.08428712457911304",
            "extra": "mean: 3.2187536488000204 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.3234116794101288,
            "unit": "iter/sec",
            "range": "stddev: 0.14373118045154987",
            "extra": "mean: 3.092034282200018 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f23aa5b6aed3e4041c14a5f625e8efd2f5d7a455",
          "message": "Merge pull request #1389 from procrastinate-org/remove-success-job",
          "timestamp": "2025-05-10T15:48:55+02:00",
          "tree_id": "59fedb5bfb1544b2a5ecac22cfcd55bb9d87757c",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/f23aa5b6aed3e4041c14a5f625e8efd2f5d7a455"
        },
        "date": 1746885160015,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.25515899697802685,
            "unit": "iter/sec",
            "range": "stddev: 0.13653135270625374",
            "extra": "mean: 3.9191249842000104 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.4473615699056135,
            "unit": "iter/sec",
            "range": "stddev: 0.035153453998573496",
            "extra": "mean: 2.2353283502000068 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3767203225865879,
            "unit": "iter/sec",
            "range": "stddev: 0.031560128743233766",
            "extra": "mean: 2.654489126400006 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5531975053963435,
            "unit": "iter/sec",
            "range": "stddev: 0.2117150662615327",
            "extra": "mean: 1.807672649 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.22367628426640357,
            "unit": "iter/sec",
            "range": "stddev: 0.500787001275422",
            "extra": "mean: 4.470746656400001 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.24782483275663478,
            "unit": "iter/sec",
            "range": "stddev: 0.16048338713951124",
            "extra": "mean: 4.0351081401999975 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.31960957065543566,
            "unit": "iter/sec",
            "range": "stddev: 0.062410284004140344",
            "extra": "mean: 3.1288174442000014 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.31122347974552206,
            "unit": "iter/sec",
            "range": "stddev: 0.12347156145167616",
            "extra": "mean: 3.2131251819999873 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "463deadc7d295199b0ae668eab546b0859370161",
          "message": "Merge pull request #1390 from procrastinate-org/sync-pre-commit",
          "timestamp": "2025-05-10T15:51:13+02:00",
          "tree_id": "70ac18364711208cdba3925fd740aea4cd43f755",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/463deadc7d295199b0ae668eab546b0859370161"
        },
        "date": 1746885293668,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.26005104370303195,
            "unit": "iter/sec",
            "range": "stddev: 0.13825995867095853",
            "extra": "mean: 3.8453989099999943 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.47212098805705527,
            "unit": "iter/sec",
            "range": "stddev: 0.030123927334710966",
            "extra": "mean: 2.1181011335999984 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.36636895596380614,
            "unit": "iter/sec",
            "range": "stddev: 0.09878906542600317",
            "extra": "mean: 2.729488903800001 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5698965992284847,
            "unit": "iter/sec",
            "range": "stddev: 0.20274948740172946",
            "extra": "mean: 1.754704276800004 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.23849192661153495,
            "unit": "iter/sec",
            "range": "stddev: 0.12908703965035126",
            "extra": "mean: 4.193014053799982 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.25828802074531443,
            "unit": "iter/sec",
            "range": "stddev: 0.07738642667000734",
            "extra": "mean: 3.8716468426000006 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3117102396179251,
            "unit": "iter/sec",
            "range": "stddev: 0.053922982908727",
            "extra": "mean: 3.208107636200009 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.31648869231204635,
            "unit": "iter/sec",
            "range": "stddev: 0.14966148052464476",
            "extra": "mean: 3.1596705483999927 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "88b8878ca9078a971270557f43eb29d15527cd98",
          "message": "Merge pull request #1391 from procrastinate-org/fix-badges",
          "timestamp": "2025-05-12T00:54:22+02:00",
          "tree_id": "711e877ffbcbd4c64c3f5366b42c20dabf6034eb",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/88b8878ca9078a971270557f43eb29d15527cd98"
        },
        "date": 1747004287892,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.21991229439666124,
            "unit": "iter/sec",
            "range": "stddev: 1.367152386872372",
            "extra": "mean: 4.547267367400002 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.4450510581355062,
            "unit": "iter/sec",
            "range": "stddev: 0.015260564994129356",
            "extra": "mean: 2.2469332039999927 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3684138325736291,
            "unit": "iter/sec",
            "range": "stddev: 0.024773236595518784",
            "extra": "mean: 2.714338908000002 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5351589609697973,
            "unit": "iter/sec",
            "range": "stddev: 0.22189014456837672",
            "extra": "mean: 1.868603672800009 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.23231668656780258,
            "unit": "iter/sec",
            "range": "stddev: 0.11124972530568478",
            "extra": "mean: 4.304469105399994 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2466964006016157,
            "unit": "iter/sec",
            "range": "stddev: 0.1269965805131304",
            "extra": "mean: 4.053565425200008 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.31079934987730456,
            "unit": "iter/sec",
            "range": "stddev: 0.08488582557357316",
            "extra": "mean: 3.217509947799999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.30162985528215225,
            "unit": "iter/sec",
            "range": "stddev: 0.13822822385694947",
            "extra": "mean: 3.315321684799983 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bb75a56b4dad2da8538a39ae9b8d2f10941e5a9c",
          "message": "Merge pull request #1392 from procrastinate-org/renovate/lock-file-maintenance\n\nLock file maintenance",
          "timestamp": "2025-05-12T02:48:16Z",
          "tree_id": "0d25e4a7f272618baf8ec9b54e3079e8c045b8ae",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/bb75a56b4dad2da8538a39ae9b8d2f10941e5a9c"
        },
        "date": 1747018328261,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.24697020879614615,
            "unit": "iter/sec",
            "range": "stddev: 0.1331932478438396",
            "extra": "mean: 4.0490713631999995 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.41378740445994033,
            "unit": "iter/sec",
            "range": "stddev: 0.059685453169176124",
            "extra": "mean: 2.416699950800006 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3287435384300346,
            "unit": "iter/sec",
            "range": "stddev: 0.21568352506550964",
            "extra": "mean: 3.041884883199998 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5475519923422254,
            "unit": "iter/sec",
            "range": "stddev: 0.2965138063207665",
            "extra": "mean: 1.8263105860000053 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.21934367248709508,
            "unit": "iter/sec",
            "range": "stddev: 0.19003842898020462",
            "extra": "mean: 4.5590556074 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.23514800797307456,
            "unit": "iter/sec",
            "range": "stddev: 0.16089461854392323",
            "extra": "mean: 4.252640745799999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.29655973295194954,
            "unit": "iter/sec",
            "range": "stddev: 0.20999620662376317",
            "extra": "mean: 3.372001957400016 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.309307944429952,
            "unit": "iter/sec",
            "range": "stddev: 0.07508327806251257",
            "extra": "mean: 3.233023974999992 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kai.schlamp@gmail.com",
            "name": "Kai Schlamp",
            "username": "medihack"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "735d2bb8bfc5be3c42f4771523fa06ed88dff454",
          "message": "Merge pull request #1393 from procrastinate-org/fix-publish-workflow\n\nFix publish workflow by using ref",
          "timestamp": "2025-05-14T21:14:05+02:00",
          "tree_id": "1a92b30e5fe3452d2444b1232a26ade199d2c6dd",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/735d2bb8bfc5be3c42f4771523fa06ed88dff454"
        },
        "date": 1747250263096,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.26592167916864645,
            "unit": "iter/sec",
            "range": "stddev: 0.06462425962562186",
            "extra": "mean: 3.760505736600001 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.4879190617720525,
            "unit": "iter/sec",
            "range": "stddev: 0.01614906573043973",
            "extra": "mean: 2.0495202551999965 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.360842871984857,
            "unit": "iter/sec",
            "range": "stddev: 0.19203500137154134",
            "extra": "mean: 2.771289327400004 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5866337105171644,
            "unit": "iter/sec",
            "range": "stddev: 0.221729647912213",
            "extra": "mean: 1.7046412132000057 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.23454243418909632,
            "unit": "iter/sec",
            "range": "stddev: 0.21216363198196592",
            "extra": "mean: 4.263620796199996 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2636957972179979,
            "unit": "iter/sec",
            "range": "stddev: 0.08811307752493612",
            "extra": "mean: 3.7922485323999977 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3120540723511981,
            "unit": "iter/sec",
            "range": "stddev: 0.09224391308990836",
            "extra": "mean: 3.2045728243999974 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.324420916173353,
            "unit": "iter/sec",
            "range": "stddev: 0.16865904353670702",
            "extra": "mean: 3.082415313399997 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c49a2a6ff1951fafd4faf57167110f5f4ce39108",
          "message": "Merge pull request #1394 from procrastinate-org/merge-queue",
          "timestamp": "2025-05-14T22:52:32+02:00",
          "tree_id": "140dbf54f3845adfc9435027e4f280b07eea6454",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/c49a2a6ff1951fafd4faf57167110f5f4ce39108"
        },
        "date": 1747256207445,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.23554218654346848,
            "unit": "iter/sec",
            "range": "stddev: 0.0682503367705353",
            "extra": "mean: 4.245523974599996 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.42365167674944704,
            "unit": "iter/sec",
            "range": "stddev: 0.03971572627891516",
            "extra": "mean: 2.3604296993999925 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.32252563718619004,
            "unit": "iter/sec",
            "range": "stddev: 0.211638185006909",
            "extra": "mean: 3.1005287167999995 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5097372155535311,
            "unit": "iter/sec",
            "range": "stddev: 0.2334281201071257",
            "extra": "mean: 1.9617951553999944 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.19965954209019926,
            "unit": "iter/sec",
            "range": "stddev: 0.3025912815971767",
            "extra": "mean: 5.0085259614000055 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.22351124574884193,
            "unit": "iter/sec",
            "range": "stddev: 0.32063083738921405",
            "extra": "mean: 4.474047811999998 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.27107145357141976,
            "unit": "iter/sec",
            "range": "stddev: 0.15169614772827267",
            "extra": "mean: 3.689064218399994 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.28181131750473504,
            "unit": "iter/sec",
            "range": "stddev: 0.19349643088222904",
            "extra": "mean: 3.5484735278000246 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c2e86a8a2da789f17fd04ee5e2f7528ac7108adb",
          "message": "Merge pull request #1395 from procrastinate-org/remove-duplicate-benchmark-action\n\nRemove duplicate GitHub Action benchmark workflow",
          "timestamp": "2025-05-14T20:59:50Z",
          "tree_id": "baf516a7a4e8d957bb69fce432fc5bf5001ab750",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/c2e86a8a2da789f17fd04ee5e2f7528ac7108adb"
        },
        "date": 1747257460690,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2502166655507463,
            "unit": "iter/sec",
            "range": "stddev: 0.08035748983043488",
            "extra": "mean: 3.996536352999999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.44999015466990566,
            "unit": "iter/sec",
            "range": "stddev: 0.05690674693689471",
            "extra": "mean: 2.2222708422000013 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.35402738833436515,
            "unit": "iter/sec",
            "range": "stddev: 0.06155028148385945",
            "extra": "mean: 2.824640219799997 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5500616598548405,
            "unit": "iter/sec",
            "range": "stddev: 0.19096224952938265",
            "extra": "mean: 1.8179780067999958 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.22726002938716516,
            "unit": "iter/sec",
            "range": "stddev: 0.11928988543478596",
            "extra": "mean: 4.400245844800002 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2368789033909473,
            "unit": "iter/sec",
            "range": "stddev: 0.2358356250769804",
            "extra": "mean: 4.221566318000003 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3046456574568377,
            "unit": "iter/sec",
            "range": "stddev: 0.17543177315095457",
            "extra": "mean: 3.2825020660000064 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.2913868503825995,
            "unit": "iter/sec",
            "range": "stddev: 0.22345024331015678",
            "extra": "mean: 3.431863856199999 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kai.schlamp@gmail.com",
            "name": "Kai Schlamp",
            "username": "medihack"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d5a4e02045b0f0c7e6e9a618b8539c5751a8ac4e",
          "message": "Merge pull request #1399 from jakajancar/patch-1\n\nRemove rogue debug print()",
          "timestamp": "2025-05-16T08:04:10+02:00",
          "tree_id": "cbc3b4b7610d70e7e26e389e31703071cc45f8c9",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/d5a4e02045b0f0c7e6e9a618b8539c5751a8ac4e"
        },
        "date": 1747375663379,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.27580286509966956,
            "unit": "iter/sec",
            "range": "stddev: 0.08742987858935089",
            "extra": "mean: 3.625778142800004 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5220656306433674,
            "unit": "iter/sec",
            "range": "stddev: 0.014683386145358666",
            "extra": "mean: 1.9154679819999842 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.35241309556321687,
            "unit": "iter/sec",
            "range": "stddev: 0.12993129243318488",
            "extra": "mean: 2.83757900199999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6264832467777833,
            "unit": "iter/sec",
            "range": "stddev: 0.2029438434095412",
            "extra": "mean: 1.5962118782000005 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.25857783584022426,
            "unit": "iter/sec",
            "range": "stddev: 0.05101149469949758",
            "extra": "mean: 3.8673074849999978 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2754336157237761,
            "unit": "iter/sec",
            "range": "stddev: 0.07944395726033383",
            "extra": "mean: 3.630638901399999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.33047420693670015,
            "unit": "iter/sec",
            "range": "stddev: 0.16431099482917866",
            "extra": "mean: 3.0259547614000097 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.3277885125478143,
            "unit": "iter/sec",
            "range": "stddev: 0.1167490823903784",
            "extra": "mean: 3.050747545199988 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "075ff87f15212f9b9d93e3937199026eddc129fe",
          "message": "Merge pull request #1400 from procrastinate-org/renovate/all\n\nUpdate all dependencies",
          "timestamp": "2025-05-17T01:42:28Z",
          "tree_id": "9b90eda5170fa1d4feffdf20872cd88eae213f7f",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/075ff87f15212f9b9d93e3937199026eddc129fe"
        },
        "date": 1747446373841,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2547754251946026,
            "unit": "iter/sec",
            "range": "stddev: 0.1912304469021445",
            "extra": "mean: 3.9250253404000004 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.49441230612560283,
            "unit": "iter/sec",
            "range": "stddev: 0.03453982142267305",
            "extra": "mean: 2.022603376999996 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3896982708419626,
            "unit": "iter/sec",
            "range": "stddev: 0.018418455065327657",
            "extra": "mean: 2.5660878551999984 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5868077113550547,
            "unit": "iter/sec",
            "range": "stddev: 0.22481784987784548",
            "extra": "mean: 1.704135751200002 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.24773194102377746,
            "unit": "iter/sec",
            "range": "stddev: 0.07845750235096118",
            "extra": "mean: 4.036621179600007 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2504554784583522,
            "unit": "iter/sec",
            "range": "stddev: 0.12849863329042802",
            "extra": "mean: 3.9927255979999985 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.311980279656639,
            "unit": "iter/sec",
            "range": "stddev: 0.09915434134761013",
            "extra": "mean: 3.2053308020000033 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.30504788242198094,
            "unit": "iter/sec",
            "range": "stddev: 0.2222365063981879",
            "extra": "mean: 3.278173878999996 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3a63e3a2413e433f23eb934bd1a4f4e079957029",
          "message": "Merge pull request #1401 from procrastinate-org/renovate/all\n\nUpdate all dependencies",
          "timestamp": "2025-05-24T03:32:29Z",
          "tree_id": "e124315bfbf4916e57fe4ffdd6afe25f2e24196c",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/3a63e3a2413e433f23eb934bd1a4f4e079957029"
        },
        "date": 1748057766021,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2771813011724707,
            "unit": "iter/sec",
            "range": "stddev: 0.06435612859491158",
            "extra": "mean: 3.6077469719999953 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5136587980784864,
            "unit": "iter/sec",
            "range": "stddev: 0.012628400906306615",
            "extra": "mean: 1.946817622399999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.38537595899144467,
            "unit": "iter/sec",
            "range": "stddev: 0.17107382160285645",
            "extra": "mean: 2.594868664400002 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.634846587543276,
            "unit": "iter/sec",
            "range": "stddev: 0.17472925685047336",
            "extra": "mean: 1.57518370520001 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.24339192240128985,
            "unit": "iter/sec",
            "range": "stddev: 0.10785107368209501",
            "extra": "mean: 4.108599784800009 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2748211604472572,
            "unit": "iter/sec",
            "range": "stddev: 0.09555759692867695",
            "extra": "mean: 3.638729995800003 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3284221383440022,
            "unit": "iter/sec",
            "range": "stddev: 0.13309469630433254",
            "extra": "mean: 3.044861729000013 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.3056173530907137,
            "unit": "iter/sec",
            "range": "stddev: 0.22499446709794443",
            "extra": "mean: 3.2720655090000035 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a2937e19a29e4982787391a5a013e3eb8585d618",
          "message": "Merge pull request #1402 from procrastinate-org/renovate/all\n\nUpdate pre-commit hook RobertCraigie/pyright-python to v1.1.401",
          "timestamp": "2025-05-24T03:41:18Z",
          "tree_id": "e124315bfbf4916e57fe4ffdd6afe25f2e24196c",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/a2937e19a29e4982787391a5a013e3eb8585d618"
        },
        "date": 1748058301477,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2606088145908143,
            "unit": "iter/sec",
            "range": "stddev: 0.0768488647181584",
            "extra": "mean: 3.8371687526000016 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.4592437146364917,
            "unit": "iter/sec",
            "range": "stddev: 0.03458908723756696",
            "extra": "mean: 2.1774930567999973 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.36367485204685635,
            "unit": "iter/sec",
            "range": "stddev: 0.16552924884317663",
            "extra": "mean: 2.7497089622000006 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5588036934814559,
            "unit": "iter/sec",
            "range": "stddev: 0.24702694084822704",
            "extra": "mean: 1.789537205399995 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.24016491128830483,
            "unit": "iter/sec",
            "range": "stddev: 0.09728334128255389",
            "extra": "mean: 4.163805589400004 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2575941607052128,
            "unit": "iter/sec",
            "range": "stddev: 0.1426867622776565",
            "extra": "mean: 3.882075576799997 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.31094200382915427,
            "unit": "iter/sec",
            "range": "stddev: 0.06464397496714773",
            "extra": "mean: 3.2160338188000024 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.30967424634700064,
            "unit": "iter/sec",
            "range": "stddev: 0.17065197736927162",
            "extra": "mean: 3.2291997535999997 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3a18867df9393dd5b9123b1408a67399aa6c94f7",
          "message": "Merge pull request #1404 from procrastinate-org/sync-pre-commit-with-uv",
          "timestamp": "2025-05-28T00:00:36+02:00",
          "tree_id": "adf31784d00a1d622f3b09d5bc666103a09954a8",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/3a18867df9393dd5b9123b1408a67399aa6c94f7"
        },
        "date": 1748383453592,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.26229569153896076,
            "unit": "iter/sec",
            "range": "stddev: 0.15136106457315035",
            "extra": "mean: 3.812491139799994 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5001701819040527,
            "unit": "iter/sec",
            "range": "stddev: 0.016357796556187184",
            "extra": "mean: 1.999319503999999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3691992080740186,
            "unit": "iter/sec",
            "range": "stddev: 0.16185588942084217",
            "extra": "mean: 2.708564856400005 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6357147263263483,
            "unit": "iter/sec",
            "range": "stddev: 0.1437708089371791",
            "extra": "mean: 1.573032617599995 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.23797073732412521,
            "unit": "iter/sec",
            "range": "stddev: 0.11939016531306557",
            "extra": "mean: 4.202197342599993 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.27202319000045116,
            "unit": "iter/sec",
            "range": "stddev: 0.11174473467917338",
            "extra": "mean: 3.676157168799989 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3298321088111587,
            "unit": "iter/sec",
            "range": "stddev: 0.08071487718132164",
            "extra": "mean: 3.0318455155999913 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.32111288865519766,
            "unit": "iter/sec",
            "range": "stddev: 0.0648957802861331",
            "extra": "mean: 3.1141696123999965 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a0872de172fddac74893bf60e6d00ef7f7790931",
          "message": "Merge pull request #1407 from procrastinate-org/renovate/all\n\nUpdate all dependencies",
          "timestamp": "2025-05-31T01:11:49Z",
          "tree_id": "2243c56d7fbda707d37befcb64f7cd0b873acefa",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/a0872de172fddac74893bf60e6d00ef7f7790931"
        },
        "date": 1748654124462,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.26776243238245606,
            "unit": "iter/sec",
            "range": "stddev: 0.07088806405281263",
            "extra": "mean: 3.734653853799995 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5038783494385631,
            "unit": "iter/sec",
            "range": "stddev: 0.016850198436025147",
            "extra": "mean: 1.984606008800003 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.36805510324906154,
            "unit": "iter/sec",
            "range": "stddev: 0.1259495971239335",
            "extra": "mean: 2.716984470999995 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.616958726917808,
            "unit": "iter/sec",
            "range": "stddev: 0.13746391254878917",
            "extra": "mean: 1.6208539670000022 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.24687613791460986,
            "unit": "iter/sec",
            "range": "stddev: 0.08708944257695353",
            "extra": "mean: 4.050614241000005 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.26941454121239694,
            "unit": "iter/sec",
            "range": "stddev: 0.11176200388667011",
            "extra": "mean: 3.711752140400006 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3229074820732641,
            "unit": "iter/sec",
            "range": "stddev: 0.17995173034086182",
            "extra": "mean: 3.0968622763999973 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.32273457170789527,
            "unit": "iter/sec",
            "range": "stddev: 0.11639498209846447",
            "extra": "mean: 3.098521471400011 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d698cda257c6fbbcceb1593eba2a46e2fd6fe397",
          "message": "Merge pull request #1412 from rsp2k/main",
          "timestamp": "2025-06-06T00:05:30+02:00",
          "tree_id": "19765b2ff5ce7c1fa1f26245f060b55cf042c66a",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/d698cda257c6fbbcceb1593eba2a46e2fd6fe397"
        },
        "date": 1749161346604,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.27049769658938827,
            "unit": "iter/sec",
            "range": "stddev: 0.10380750546476518",
            "extra": "mean: 3.6968891514000064 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5125248026204599,
            "unit": "iter/sec",
            "range": "stddev: 0.028834328028505305",
            "extra": "mean: 1.9511250868000047 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3777217892269141,
            "unit": "iter/sec",
            "range": "stddev: 0.16394565018411422",
            "extra": "mean: 2.647451188999997 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5621829293478665,
            "unit": "iter/sec",
            "range": "stddev: 0.13995021618312106",
            "extra": "mean: 1.7787804428000016 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.24393051410576902,
            "unit": "iter/sec",
            "range": "stddev: 0.08010274782809157",
            "extra": "mean: 4.099528112200005 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2754594623697884,
            "unit": "iter/sec",
            "range": "stddev: 0.10758004949533997",
            "extra": "mean: 3.6302982348 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.33071852154161285,
            "unit": "iter/sec",
            "range": "stddev: 0.18057077523466386",
            "extra": "mean: 3.023719371200002 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.32091220158994727,
            "unit": "iter/sec",
            "range": "stddev: 0.15557302550601199",
            "extra": "mean: 3.116117103199997 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c9a09f2126e25da6116681499f9c52e1c078df11",
          "message": "Merge pull request #1413 from procrastinate-org/renovate/all\n\nUpdate all dependencies",
          "timestamp": "2025-06-07T01:34:08Z",
          "tree_id": "35069748103375d1efef37908dfd308b6d79711e",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/c9a09f2126e25da6116681499f9c52e1c078df11"
        },
        "date": 1749260258429,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.28302469689292065,
            "unit": "iter/sec",
            "range": "stddev: 0.10349292802276756",
            "extra": "mean: 3.5332605634000176 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5412021877139397,
            "unit": "iter/sec",
            "range": "stddev: 0.013038037126288251",
            "extra": "mean: 1.847738281000011 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3900320216414557,
            "unit": "iter/sec",
            "range": "stddev: 0.1628383760210284",
            "extra": "mean: 2.563892051200014 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6646124019265295,
            "unit": "iter/sec",
            "range": "stddev: 0.1931326714155604",
            "extra": "mean: 1.5046363822000217 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.2688960852857434,
            "unit": "iter/sec",
            "range": "stddev: 0.0714998748053563",
            "extra": "mean: 3.7189087335999944 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.28847252011664737,
            "unit": "iter/sec",
            "range": "stddev: 0.06548035553620964",
            "extra": "mean: 3.4665346966000015 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.358391139240692,
            "unit": "iter/sec",
            "range": "stddev: 0.08441610381877962",
            "extra": "mean: 2.790247554999985 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.3480211819659541,
            "unit": "iter/sec",
            "range": "stddev: 0.18065676472087797",
            "extra": "mean: 2.8733883217999847 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "34a520cc2bfb89d3fe505e0d69e3e11dbc18d138",
          "message": "Merge pull request #1414 from procrastinate-org/renovate/all\n\nUpdate all dependencies",
          "timestamp": "2025-06-07T01:41:27Z",
          "tree_id": "35069748103375d1efef37908dfd308b6d79711e",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/34a520cc2bfb89d3fe505e0d69e3e11dbc18d138"
        },
        "date": 1749260709039,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.25753290596458756,
            "unit": "iter/sec",
            "range": "stddev: 0.09689808516154898",
            "extra": "mean: 3.882998936599995 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.48989256381246177,
            "unit": "iter/sec",
            "range": "stddev: 0.030410296351054578",
            "extra": "mean: 2.041263888999987 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3607833871896099,
            "unit": "iter/sec",
            "range": "stddev: 0.16411582301750105",
            "extra": "mean: 2.7717462485999933 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5487059334300507,
            "unit": "iter/sec",
            "range": "stddev: 0.22956821631488988",
            "extra": "mean: 1.8224698132000072 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.24653932614755403,
            "unit": "iter/sec",
            "range": "stddev: 0.050929858238526665",
            "extra": "mean: 4.0561480216000065 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.26424453714404983,
            "unit": "iter/sec",
            "range": "stddev: 0.1417755842834029",
            "extra": "mean: 3.7843734095999935 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.32182926062780753,
            "unit": "iter/sec",
            "range": "stddev: 0.07911008723522092",
            "extra": "mean: 3.1072376640000128 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.32607199416247007,
            "unit": "iter/sec",
            "range": "stddev: 0.11331461042259652",
            "extra": "mean: 3.066807385800007 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bd7d3f8eaab93744eb81917ea0c63550b2663d06",
          "message": "Merge pull request #1406 from procrastinate-org/upgrade",
          "timestamp": "2025-06-13T14:02:57+02:00",
          "tree_id": "54578adde389efcb3ae779a5a61a8b16c96db1d7",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/bd7d3f8eaab93744eb81917ea0c63550b2663d06"
        },
        "date": 1749816394203,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.26766149647016374,
            "unit": "iter/sec",
            "range": "stddev: 0.08836855440272268",
            "extra": "mean: 3.7360622024000008 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5157615546393504,
            "unit": "iter/sec",
            "range": "stddev: 0.025967520853176534",
            "extra": "mean: 1.9388804593999964 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3690356924580949,
            "unit": "iter/sec",
            "range": "stddev: 0.13582987104783434",
            "extra": "mean: 2.709764991399993 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.7191781452282421,
            "unit": "iter/sec",
            "range": "stddev: 0.013647158414739688",
            "extra": "mean: 1.3904760685999917 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.23778177869874192,
            "unit": "iter/sec",
            "range": "stddev: 0.11418607378056787",
            "extra": "mean: 4.205536712999998 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2677863699704114,
            "unit": "iter/sec",
            "range": "stddev: 0.0978473382696081",
            "extra": "mean: 3.734320010800002 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.32406350231547004,
            "unit": "iter/sec",
            "range": "stddev: 0.15910015896475363",
            "extra": "mean: 3.085814949400003 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.31987459538097296,
            "unit": "iter/sec",
            "range": "stddev: 0.13723649825688533",
            "extra": "mean: 3.1262251345999914 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "01d61b0c06295726dfd08324e053a64898ab562e",
          "message": "Merge pull request #1418 from procrastinate-org/renovate/major-all\n\nUpdate pre-commit hook PyCQA/doc8 to v2",
          "timestamp": "2025-06-14T02:00:04Z",
          "tree_id": "54578adde389efcb3ae779a5a61a8b16c96db1d7",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/01d61b0c06295726dfd08324e053a64898ab562e"
        },
        "date": 1749866650408,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.23774095878266008,
            "unit": "iter/sec",
            "range": "stddev: 0.3332509139755764",
            "extra": "mean: 4.206258799999995 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.3424296471266752,
            "unit": "iter/sec",
            "range": "stddev: 0.3026670966045859",
            "extra": "mean: 2.920307889199995 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.32535889589854283,
            "unit": "iter/sec",
            "range": "stddev: 0.17723774717663945",
            "extra": "mean: 3.073528994000003 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5083531054172741,
            "unit": "iter/sec",
            "range": "stddev: 0.22700833002519508",
            "extra": "mean: 1.9671366011999964 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.23691560404113898,
            "unit": "iter/sec",
            "range": "stddev: 0.1502551111811929",
            "extra": "mean: 4.220912354200005 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.22229799927289368,
            "unit": "iter/sec",
            "range": "stddev: 0.32430278991863826",
            "extra": "mean: 4.498466037799995 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.2969023108253452,
            "unit": "iter/sec",
            "range": "stddev: 0.08927232942082657",
            "extra": "mean: 3.368111205400004 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.27738570448811783,
            "unit": "iter/sec",
            "range": "stddev: 0.17518898133138702",
            "extra": "mean: 3.6050884520000066 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e8666e09d6588291e537a4d4b1a82b4c3d338abd",
          "message": "Merge pull request #1352 from procrastinate-org/threads-safe-memory-connector",
          "timestamp": "2025-06-14T09:07:24+02:00",
          "tree_id": "6e5dc56acb2a92caea70ede500d4e4f1bbc5e3bd",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/e8666e09d6588291e537a4d4b1a82b4c3d338abd"
        },
        "date": 1749885078851,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.24440137142916207,
            "unit": "iter/sec",
            "range": "stddev: 0.06744723849167392",
            "extra": "mean: 4.0916300680000175 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.3957906661776492,
            "unit": "iter/sec",
            "range": "stddev: 0.10805394206266167",
            "extra": "mean: 2.5265881322000494 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.347315363592206,
            "unit": "iter/sec",
            "range": "stddev: 0.23081059438637064",
            "extra": "mean: 2.879227655400041 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5732113070708709,
            "unit": "iter/sec",
            "range": "stddev: 0.19601593864830086",
            "extra": "mean: 1.7445573519999698 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.22705719038621744,
            "unit": "iter/sec",
            "range": "stddev: 0.12471599060687047",
            "extra": "mean: 4.404176755200001 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2381616556197472,
            "unit": "iter/sec",
            "range": "stddev: 0.11663161823939584",
            "extra": "mean: 4.198828721599989 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3190326031239871,
            "unit": "iter/sec",
            "range": "stddev: 0.1494132369325736",
            "extra": "mean: 3.134475881799972 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.3162587052604295,
            "unit": "iter/sec",
            "range": "stddev: 0.1572293121246467",
            "extra": "mean: 3.161968297999988 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f0f74fccf9d2be869e17b270e463852ae18fe848",
          "message": "Merge pull request #1424 from procrastinate-org/fix-pyright",
          "timestamp": "2025-06-21T18:53:10+02:00",
          "tree_id": "be96cdf5d66add19def40d1113aea4a9d9e7d66b",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/f0f74fccf9d2be869e17b270e463852ae18fe848"
        },
        "date": 1750524998058,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2730971869087783,
            "unit": "iter/sec",
            "range": "stddev: 0.09737312706944024",
            "extra": "mean: 3.66170011240001 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5107899074635874,
            "unit": "iter/sec",
            "range": "stddev: 0.022665696640312212",
            "extra": "mean: 1.9577520725999988 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3829383725556826,
            "unit": "iter/sec",
            "range": "stddev: 0.18252404267271927",
            "extra": "mean: 2.611386248200006 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6478131162395179,
            "unit": "iter/sec",
            "range": "stddev: 0.1516162728094173",
            "extra": "mean: 1.5436550679999925 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.24359007770476446,
            "unit": "iter/sec",
            "range": "stddev: 0.2689424267326874",
            "extra": "mean: 4.105257527000004 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2788364524176228,
            "unit": "iter/sec",
            "range": "stddev: 0.08623539840050305",
            "extra": "mean: 3.586331669799995 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.34226659294837614,
            "unit": "iter/sec",
            "range": "stddev: 0.09421707195233593",
            "extra": "mean: 2.9216991099999916 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.32715239525645223,
            "unit": "iter/sec",
            "range": "stddev: 0.13415395469429722",
            "extra": "mean: 3.0566794390000043 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9e914c10910e87d0e2dac3ac267048aec277923d",
          "message": "Merge pull request #1423 from procrastinate-org/ewjoachim-patch-1",
          "timestamp": "2025-06-21T19:05:55+02:00",
          "tree_id": "64b2f7cd6be6196d8d4f918b212a759724b5741c",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/9e914c10910e87d0e2dac3ac267048aec277923d"
        },
        "date": 1750525780254,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2587842102308568,
            "unit": "iter/sec",
            "range": "stddev: 0.17186753333759908",
            "extra": "mean: 3.8642233971999986 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.45333324219763577,
            "unit": "iter/sec",
            "range": "stddev: 0.08647260330035404",
            "extra": "mean: 2.205882796400002 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3789323313522566,
            "unit": "iter/sec",
            "range": "stddev: 0.025991767508479167",
            "extra": "mean: 2.638993607200007 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5501983483312347,
            "unit": "iter/sec",
            "range": "stddev: 0.18491277377031923",
            "extra": "mean: 1.8175263575999907 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.2372140457615729,
            "unit": "iter/sec",
            "range": "stddev: 0.14091935072969655",
            "extra": "mean: 4.215601975800007 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2609576183538874,
            "unit": "iter/sec",
            "range": "stddev: 0.07368985893940275",
            "extra": "mean: 3.832039877999995 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3122711217595685,
            "unit": "iter/sec",
            "range": "stddev: 0.09212503205251042",
            "extra": "mean: 3.2023454310000035 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.31378786539587816,
            "unit": "iter/sec",
            "range": "stddev: 0.11519015851586278",
            "extra": "mean: 3.1868663842000045 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "33480841378c5b820208c094ebc905f9d8d66d02",
          "message": "Merge pull request #1411 from onlyann/lock-priority",
          "timestamp": "2025-06-22T22:14:16+02:00",
          "tree_id": "99d1c1be406be5f51ad694fcfe9cd7bfc1ca00df",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/33480841378c5b820208c094ebc905f9d8d66d02"
        },
        "date": 1750623473223,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2679808068402987,
            "unit": "iter/sec",
            "range": "stddev: 0.0881662194536989",
            "extra": "mean: 3.7316105275999973 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.513589934121627,
            "unit": "iter/sec",
            "range": "stddev: 0.026857199974811428",
            "extra": "mean: 1.9470786586000002 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3591792218683767,
            "unit": "iter/sec",
            "range": "stddev: 0.2197281551412449",
            "extra": "mean: 2.784125414600001 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.7144783849159284,
            "unit": "iter/sec",
            "range": "stddev: 0.011083058562548712",
            "extra": "mean: 1.3996224674000017 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.23014209573937983,
            "unit": "iter/sec",
            "range": "stddev: 0.13484633962099848",
            "extra": "mean: 4.345141625600002 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.26532417378022555,
            "unit": "iter/sec",
            "range": "stddev: 0.17327780750604718",
            "extra": "mean: 3.7689743296000016 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3085297782072107,
            "unit": "iter/sec",
            "range": "stddev: 0.24939767918594868",
            "extra": "mean: 3.241178228600006 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.33356722858366133,
            "unit": "iter/sec",
            "range": "stddev: 0.12236140659555979",
            "extra": "mean: 2.997896418800002 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "df665c6e0e253a312997a43f77cb60295472ab09",
          "message": "Merge pull request #1421 from ticosax/doc-batch-defer",
          "timestamp": "2025-06-24T12:50:56+02:00",
          "tree_id": "d6d6ba1bb62897f3ced4bb9d9a2d2fc70d3e5e5c",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/df665c6e0e253a312997a43f77cb60295472ab09"
        },
        "date": 1750762470499,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.264463172769571,
            "unit": "iter/sec",
            "range": "stddev: 0.10755852420608958",
            "extra": "mean: 3.7812448119999997 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5176952153927943,
            "unit": "iter/sec",
            "range": "stddev: 0.015683397035319808",
            "extra": "mean: 1.9316384819999997 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.36873342854403596,
            "unit": "iter/sec",
            "range": "stddev: 0.19264008009543307",
            "extra": "mean: 2.7119862822000016 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.7315780849464412,
            "unit": "iter/sec",
            "range": "stddev: 0.010265883639097438",
            "extra": "mean: 1.3669080861999987 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.25005959397738325,
            "unit": "iter/sec",
            "range": "stddev: 0.0946511486444883",
            "extra": "mean: 3.999046723599997 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2774600101192212,
            "unit": "iter/sec",
            "range": "stddev: 0.11113566632130148",
            "extra": "mean: 3.604122985399994 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.32352666813485836,
            "unit": "iter/sec",
            "range": "stddev: 0.2291926067461089",
            "extra": "mean: 3.0909353030000033 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.2990880037869096,
            "unit": "iter/sec",
            "range": "stddev: 0.2442518032850749",
            "extra": "mean: 3.3434975236000013 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cbaa756630081afbcbcc2e0de99f9e5ad52041ea",
          "message": "Merge pull request #1356 from procrastinate-org/check-migration-file-naming",
          "timestamp": "2025-07-06T09:39:27+02:00",
          "tree_id": "2acb95743805144ee42241d9974b22c6dc1f0a0c",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/cbaa756630081afbcbcc2e0de99f9e5ad52041ea"
        },
        "date": 1751787801927,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.24703713502213895,
            "unit": "iter/sec",
            "range": "stddev: 0.09165125281577742",
            "extra": "mean: 4.047974406400002 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.44692487939222364,
            "unit": "iter/sec",
            "range": "stddev: 0.04490321844791391",
            "extra": "mean: 2.2375124906000026 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.34321258200494514,
            "unit": "iter/sec",
            "range": "stddev: 0.2150444639199186",
            "extra": "mean: 2.9136460969999973 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5632774328160804,
            "unit": "iter/sec",
            "range": "stddev: 0.2192527107430954",
            "extra": "mean: 1.775324097400005 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.22368438085902878,
            "unit": "iter/sec",
            "range": "stddev: 0.22189718969421035",
            "extra": "mean: 4.4705848309999965 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.23673985651172264,
            "unit": "iter/sec",
            "range": "stddev: 0.1585217384924644",
            "extra": "mean: 4.2240458144000055 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.2962714748564798,
            "unit": "iter/sec",
            "range": "stddev: 0.1706656458177988",
            "extra": "mean: 3.3752827553999962 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.31090814603673644,
            "unit": "iter/sec",
            "range": "stddev: 0.09044490439345713",
            "extra": "mean: 3.2163840438000024 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "41aec8f73affa2c9dfb3edde03c4c3ee40d8b99a",
          "message": "Merge pull request #1325 from ticosax/retry-failed-job",
          "timestamp": "2025-07-18T11:31:03+02:00",
          "tree_id": "b524aac806cf55a3ed1d29874791d3ea0589bee6",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/41aec8f73affa2c9dfb3edde03c4c3ee40d8b99a"
        },
        "date": 1752831269073,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.28963045836822493,
            "unit": "iter/sec",
            "range": "stddev: 0.07535499217095282",
            "extra": "mean: 3.4526755426000078 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5469286220870603,
            "unit": "iter/sec",
            "range": "stddev: 0.012075632912007181",
            "extra": "mean: 1.828392151400004 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.39487667965913364,
            "unit": "iter/sec",
            "range": "stddev: 0.2092392853108732",
            "extra": "mean: 2.5324362047999953 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.680885515176573,
            "unit": "iter/sec",
            "range": "stddev: 0.20609413723514064",
            "extra": "mean: 1.4686756844000002 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.2741501137817113,
            "unit": "iter/sec",
            "range": "stddev: 0.05301571802299985",
            "extra": "mean: 3.647636640400003 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2913494735164008,
            "unit": "iter/sec",
            "range": "stddev: 0.07342834239591023",
            "extra": "mean: 3.432304125799999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.34076746312645523,
            "unit": "iter/sec",
            "range": "stddev: 0.043050661970341006",
            "extra": "mean: 2.9345524682000246 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.3502084945855362,
            "unit": "iter/sec",
            "range": "stddev: 0.222844838122282",
            "extra": "mean: 2.855441873799998 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "97236af309a419742d52219eb07ad4830c005b60",
          "message": "Merge pull request #1425 from woolfred/fix-reconnect-on-disconnect",
          "timestamp": "2025-07-31T23:49:22+02:00",
          "tree_id": "e69514625b8a8584618019a174c24fce48088c0c",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/97236af309a419742d52219eb07ad4830c005b60"
        },
        "date": 1753998778695,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.27281905383379595,
            "unit": "iter/sec",
            "range": "stddev: 0.10990210524740879",
            "extra": "mean: 3.6654331358000007 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.49352703459135466,
            "unit": "iter/sec",
            "range": "stddev: 0.02612603687578367",
            "extra": "mean: 2.0262314522 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3633759806180852,
            "unit": "iter/sec",
            "range": "stddev: 0.2402071751669385",
            "extra": "mean: 2.7519705576000035 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.7107338749491647,
            "unit": "iter/sec",
            "range": "stddev: 0.048071493669223246",
            "extra": "mean: 1.4069963951999966 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.23332471908736757,
            "unit": "iter/sec",
            "range": "stddev: 0.1591256615627447",
            "extra": "mean: 4.285872512399999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2777336660956443,
            "unit": "iter/sec",
            "range": "stddev: 0.08814962633000091",
            "extra": "mean: 3.6005717782000035 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.32215143052707806,
            "unit": "iter/sec",
            "range": "stddev: 0.21888551264160547",
            "extra": "mean: 3.1041302481999877 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.3223760035156617,
            "unit": "iter/sec",
            "range": "stddev: 0.10960264816200066",
            "extra": "mean: 3.1019678546000025 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "415c4b5c1b92c84ff80b67f00f56993d4052d6da",
          "message": "Merge pull request #1436 from procrastinate-org/revert-1425-fix-reconnect-on-disconnect",
          "timestamp": "2025-08-07T16:00:33+02:00",
          "tree_id": "b524aac806cf55a3ed1d29874791d3ea0589bee6",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/415c4b5c1b92c84ff80b67f00f56993d4052d6da"
        },
        "date": 1754575464102,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2517152285465534,
            "unit": "iter/sec",
            "range": "stddev: 0.06593042363004956",
            "extra": "mean: 3.9727433488000314 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.4480017388144371,
            "unit": "iter/sec",
            "range": "stddev: 0.07005615214033305",
            "extra": "mean: 2.2321341936000865 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3618111735950907,
            "unit": "iter/sec",
            "range": "stddev: 0.023069191370474994",
            "extra": "mean: 2.763872630199967 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5776171793152909,
            "unit": "iter/sec",
            "range": "stddev: 0.20546190523619132",
            "extra": "mean: 1.7312504472 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.22729290386750398,
            "unit": "iter/sec",
            "range": "stddev: 0.2741491604942177",
            "extra": "mean: 4.399609415800024 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2394335199903811,
            "unit": "iter/sec",
            "range": "stddev: 0.2199270908547694",
            "extra": "mean: 4.176524657199934 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.31254022640792867,
            "unit": "iter/sec",
            "range": "stddev: 0.1696095368132795",
            "extra": "mean: 3.1995881345999804 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.2923238761525891,
            "unit": "iter/sec",
            "range": "stddev: 0.2837389763398927",
            "extra": "mean: 3.420863232800093 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d4e4485d4aada0cbbaba0245a3f10ec2b02e1ea0",
          "message": "Merge pull request #1437 from procrastinate-org/renovate/major-all\n\nUpdate actions/download-artifact action to v5",
          "timestamp": "2025-08-09T00:57:16Z",
          "tree_id": "6c3ad36ae5f891b54f95e3b10f41c4bd7302b427",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/d4e4485d4aada0cbbaba0245a3f10ec2b02e1ea0"
        },
        "date": 1754701250881,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2754213595818402,
            "unit": "iter/sec",
            "range": "stddev: 0.07711541510557347",
            "extra": "mean: 3.630800463399987 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5170379700119134,
            "unit": "iter/sec",
            "range": "stddev: 0.026472342148984373",
            "extra": "mean: 1.9340939311999819 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.37115147503523505,
            "unit": "iter/sec",
            "range": "stddev: 0.24685637835501445",
            "extra": "mean: 2.6943177307999804 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6071826105636993,
            "unit": "iter/sec",
            "range": "stddev: 0.23176041420943078",
            "extra": "mean: 1.6469509874000097 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.233085005749174,
            "unit": "iter/sec",
            "range": "stddev: 0.16249503000736176",
            "extra": "mean: 4.290280263999966 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2757033352762802,
            "unit": "iter/sec",
            "range": "stddev: 0.12716864021540125",
            "extra": "mean: 3.6270870607999997 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.32150325219042225,
            "unit": "iter/sec",
            "range": "stddev: 0.2113947862712408",
            "extra": "mean: 3.110388442999988 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.3194925034262376,
            "unit": "iter/sec",
            "range": "stddev: 0.07063349536840507",
            "extra": "mean: 3.1299638936000065 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2bfa76bc1a8016940399b7cdd5e01da09d0ce94c",
          "message": "Merge pull request #1417 from procrastinate-org/renovate/all\n\nUpdate all dependencies",
          "timestamp": "2025-08-14T11:19:52Z",
          "tree_id": "5ad8761b52ea97d345dd0bf4c12576e67ffb5dfa",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/2bfa76bc1a8016940399b7cdd5e01da09d0ce94c"
        },
        "date": 1755170636558,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.23830321999934903,
            "unit": "iter/sec",
            "range": "stddev: 0.09745748369041371",
            "extra": "mean: 4.1963344012 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.43067168849241416,
            "unit": "iter/sec",
            "range": "stddev: 0.12925477679516983",
            "extra": "mean: 2.3219543488 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3075196733767525,
            "unit": "iter/sec",
            "range": "stddev: 0.3216271041322882",
            "extra": "mean: 3.251824473599993 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5798443176756861,
            "unit": "iter/sec",
            "range": "stddev: 0.22767253898956177",
            "extra": "mean: 1.7246008446000018 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.21103633262597496,
            "unit": "iter/sec",
            "range": "stddev: 0.12474831444552636",
            "extra": "mean: 4.738520555000003 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2431871154059332,
            "unit": "iter/sec",
            "range": "stddev: 0.1275356026351505",
            "extra": "mean: 4.112059959800002 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.30487837338300355,
            "unit": "iter/sec",
            "range": "stddev: 0.12599949635572702",
            "extra": "mean: 3.279996507800013 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.283031067706352,
            "unit": "iter/sec",
            "range": "stddev: 0.39545187269819265",
            "extra": "mean: 3.533181032399989 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8a4b434357e9c26ac2aae5356d39dfb073237fd5",
          "message": "Merge pull request #1440 from procrastinate-org/renovate/major-all\n\nUpdate all dependencies (major)",
          "timestamp": "2025-08-20T21:11:13+02:00",
          "tree_id": "b2e76620577a21afb6ba1dfd1f66ef0e9d765e17",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/8a4b434357e9c26ac2aae5356d39dfb073237fd5"
        },
        "date": 1755717290049,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.27729837562650467,
            "unit": "iter/sec",
            "range": "stddev: 0.11967290618363807",
            "extra": "mean: 3.6062237931999563 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5285218727056172,
            "unit": "iter/sec",
            "range": "stddev: 0.04836021448028548",
            "extra": "mean: 1.8920692815999929 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3724862176836467,
            "unit": "iter/sec",
            "range": "stddev: 0.24127513721815416",
            "extra": "mean: 2.684663089600008 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6077616173788031,
            "unit": "iter/sec",
            "range": "stddev: 0.23952183637238783",
            "extra": "mean: 1.64538195800003 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.23640740692939227,
            "unit": "iter/sec",
            "range": "stddev: 0.1522788394848518",
            "extra": "mean: 4.229985908600019 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.28747539776706105,
            "unit": "iter/sec",
            "range": "stddev: 0.06419982339552019",
            "extra": "mean: 3.4785585401999923 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3363013135612435,
            "unit": "iter/sec",
            "range": "stddev: 0.2710011965048684",
            "extra": "mean: 2.9735239194000087 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.31334892052819324,
            "unit": "iter/sec",
            "range": "stddev: 0.2587751262396172",
            "extra": "mean: 3.1913306046000116 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "53d13dd67ae39443ea4c69410005825cb80071f1",
          "message": "Merge pull request #1441 from ozamosi/fix-migration-schema",
          "timestamp": "2025-08-23T11:07:26+02:00",
          "tree_id": "ad49d9d1c923fb3451ff7af9d08dea69073a9cb7",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/53d13dd67ae39443ea4c69410005825cb80071f1"
        },
        "date": 1755940261797,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2745630811711811,
            "unit": "iter/sec",
            "range": "stddev: 0.07220292930932916",
            "extra": "mean: 3.6421502692000045 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5242732506897935,
            "unit": "iter/sec",
            "range": "stddev: 0.022306323793903782",
            "extra": "mean: 1.9074022919999947 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3754495676205514,
            "unit": "iter/sec",
            "range": "stddev: 0.15892301293891284",
            "extra": "mean: 2.6634735694000087 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6284600456997324,
            "unit": "iter/sec",
            "range": "stddev: 0.20193510230560888",
            "extra": "mean: 1.591191049999992 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.2577467991592863,
            "unit": "iter/sec",
            "range": "stddev: 0.06381696450137024",
            "extra": "mean: 3.879776599600001 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2724972389609655,
            "unit": "iter/sec",
            "range": "stddev: 0.08870939231585724",
            "extra": "mean: 3.6697619536000046 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3218757294019887,
            "unit": "iter/sec",
            "range": "stddev: 0.21355250384885313",
            "extra": "mean: 3.106789076199982 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.2987330967933241,
            "unit": "iter/sec",
            "range": "stddev: 0.12776877296635836",
            "extra": "mean: 3.3474697338000055 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b5042b97aa57faae344790b4cfa2e9ca2701264c",
          "message": "Merge pull request #1420 from procrastinate-org/renovate/lock-file-maintenance\n\nLock file maintenance",
          "timestamp": "2025-08-23T09:25:20Z",
          "tree_id": "35c66074d78e4ca6562a9417cc0fad8b1800224a",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/b5042b97aa57faae344790b4cfa2e9ca2701264c"
        },
        "date": 1755941350307,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.25991258911840753,
            "unit": "iter/sec",
            "range": "stddev: 0.09528626203471793",
            "extra": "mean: 3.8474473413999704 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.47121073327803203,
            "unit": "iter/sec",
            "range": "stddev: 0.03547120966799174",
            "extra": "mean: 2.1221927460000414 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.37089268001447373,
            "unit": "iter/sec",
            "range": "stddev: 0.06784637945429015",
            "extra": "mean: 2.6961977248000037 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5801262844769731,
            "unit": "iter/sec",
            "range": "stddev: 0.2212666448118315",
            "extra": "mean: 1.7237626129999852 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.22803221266623544,
            "unit": "iter/sec",
            "range": "stddev: 0.27336050599802675",
            "extra": "mean: 4.385345334800013 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.23951912122746682,
            "unit": "iter/sec",
            "range": "stddev: 0.26861683766712047",
            "extra": "mean: 4.175032017800026 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3143591395002133,
            "unit": "iter/sec",
            "range": "stddev: 0.10698797177495513",
            "extra": "mean: 3.181075000999999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.303356882838554,
            "unit": "iter/sec",
            "range": "stddev: 0.13212763538633737",
            "extra": "mean: 3.2964473746000293 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1b83694331984718a943622ad3ddb8d92636a0d9",
          "message": "Merge pull request #1439 from procrastinate-org/renovate/all\n\nUpdate all dependencies",
          "timestamp": "2025-08-23T09:26:38Z",
          "tree_id": "20ec6d6fe5726df28d602f33648f23a4a70d3e05",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/1b83694331984718a943622ad3ddb8d92636a0d9"
        },
        "date": 1755941421467,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.26379096005321623,
            "unit": "iter/sec",
            "range": "stddev: 0.1651853363822795",
            "extra": "mean: 3.790880475199998 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.4509877637322565,
            "unit": "iter/sec",
            "range": "stddev: 0.08593718864706322",
            "extra": "mean: 2.217355060199998 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3732259662511768,
            "unit": "iter/sec",
            "range": "stddev: 0.024649222734460265",
            "extra": "mean: 2.6793419815999924 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5201263278372759,
            "unit": "iter/sec",
            "range": "stddev: 0.20750320850045964",
            "extra": "mean: 1.922609847800004 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.2316960749965153,
            "unit": "iter/sec",
            "range": "stddev: 0.18236768158822073",
            "extra": "mean: 4.315998879200004 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.24582436926146478,
            "unit": "iter/sec",
            "range": "stddev: 0.21011804767196113",
            "extra": "mean: 4.067944943800001 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.32598568267726097,
            "unit": "iter/sec",
            "range": "stddev: 0.0684818370886478",
            "extra": "mean: 3.067619386800004 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.31188262261768446,
            "unit": "iter/sec",
            "range": "stddev: 0.2201319554104522",
            "extra": "mean: 3.2063344588000064 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "76a87d431cbdb4818f5e79003352dee8dd58d8b5",
          "message": "Merge pull request #1442 from procrastinate-org/upgrade",
          "timestamp": "2025-08-23T11:38:22+02:00",
          "tree_id": "5d70a51e22eeedc7f12ed326eaa44e61338a094d",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/76a87d431cbdb4818f5e79003352dee8dd58d8b5"
        },
        "date": 1755942111812,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2764196711445587,
            "unit": "iter/sec",
            "range": "stddev: 0.06007521206279668",
            "extra": "mean: 3.6176875396000012 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5319184127100194,
            "unit": "iter/sec",
            "range": "stddev: 0.016342819178793322",
            "extra": "mean: 1.8799875621999944 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3802589911545061,
            "unit": "iter/sec",
            "range": "stddev: 0.22236935937432842",
            "extra": "mean: 2.6297866013999966 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6610953498641606,
            "unit": "iter/sec",
            "range": "stddev: 0.19785846818694722",
            "extra": "mean: 1.5126411041999859 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.2584640093609254,
            "unit": "iter/sec",
            "range": "stddev: 0.0654977854525239",
            "extra": "mean: 3.8690106312000125 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.28068757875321965,
            "unit": "iter/sec",
            "range": "stddev: 0.08625716420435331",
            "extra": "mean: 3.5626799177999944 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.35057884674277934,
            "unit": "iter/sec",
            "range": "stddev: 0.08029076935545702",
            "extra": "mean: 2.8524253795999925 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.32627683660375495,
            "unit": "iter/sec",
            "range": "stddev: 0.20717469424975643",
            "extra": "mean: 3.0648819892000008 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "873a0919d51a00ccdd62d46616a865d987915cf4",
          "message": "Merge pull request #1444 from procrastinate-org/renovate/lock-file-maintenance\n\nLock file maintenance",
          "timestamp": "2025-08-25T02:14:39Z",
          "tree_id": "2b6f39cfdbeecaf9b3f0e922bdf33e44f01e68c4",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/873a0919d51a00ccdd62d46616a865d987915cf4"
        },
        "date": 1756088315151,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2696992927403846,
            "unit": "iter/sec",
            "range": "stddev: 0.08655376286958896",
            "extra": "mean: 3.7078332310000177 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.48648851738934035,
            "unit": "iter/sec",
            "range": "stddev: 0.02496064650805143",
            "extra": "mean: 2.0555469743999994 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.34930606272491754,
            "unit": "iter/sec",
            "range": "stddev: 0.2725535944620909",
            "extra": "mean: 2.8628189049999717 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5839361706808738,
            "unit": "iter/sec",
            "range": "stddev: 0.23592966541258112",
            "extra": "mean: 1.71251593960003 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.24531302413051706,
            "unit": "iter/sec",
            "range": "stddev: 0.2424783602553575",
            "extra": "mean: 4.076424411400012 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.25260321378682615,
            "unit": "iter/sec",
            "range": "stddev: 0.06479982663325509",
            "extra": "mean: 3.9587778199999777 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.21028944488218276,
            "unit": "iter/sec",
            "range": "stddev: 3.1241914454682953",
            "extra": "mean: 4.755350419800015 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.3019807631412213,
            "unit": "iter/sec",
            "range": "stddev: 0.2608248823388625",
            "extra": "mean: 3.311469212799989 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a20b9a4b022a42278adfb4f7e7b1d6926f67ab08",
          "message": "Merge pull request #1445 from Melebius/fix-docs",
          "timestamp": "2025-08-25T18:17:51+02:00",
          "tree_id": "d0813699f9fc3b5aa4f550a41c30dd4a62093755",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/a20b9a4b022a42278adfb4f7e7b1d6926f67ab08"
        },
        "date": 1756138888692,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.27541942395427915,
            "unit": "iter/sec",
            "range": "stddev: 0.06736319992652183",
            "extra": "mean: 3.6308259804000045 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5043387787527247,
            "unit": "iter/sec",
            "range": "stddev: 0.0186267872242268",
            "extra": "mean: 1.9827941894000105 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.36281778128265435,
            "unit": "iter/sec",
            "range": "stddev: 0.23743644316969514",
            "extra": "mean: 2.7562044960000094 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.61090439197289,
            "unit": "iter/sec",
            "range": "stddev: 0.19834736735177455",
            "extra": "mean: 1.6369173526000396 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.25748465852512903,
            "unit": "iter/sec",
            "range": "stddev: 0.05496284672458298",
            "extra": "mean: 3.88372653240001 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2720550248054972,
            "unit": "iter/sec",
            "range": "stddev: 0.07726623662327795",
            "extra": "mean: 3.67572699939999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.32503803516753405,
            "unit": "iter/sec",
            "range": "stddev: 0.23797482382889784",
            "extra": "mean: 3.0765630227999963 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.3222411628903827,
            "unit": "iter/sec",
            "range": "stddev: 0.11951034774876618",
            "extra": "mean: 3.103265861599971 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7d8990b7f593565510fb4587939522a4778075cf",
          "message": "Merge pull request #1448 from procrastinate-org/renovate/all\n\nUpdate all dependencies",
          "timestamp": "2025-09-06T02:42:46Z",
          "tree_id": "70c4a44d88274d2cd11fb8a50878f8521bc68234",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/7d8990b7f593565510fb4587939522a4778075cf"
        },
        "date": 1757126790320,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.26907631094410284,
            "unit": "iter/sec",
            "range": "stddev: 0.06171225016750847",
            "extra": "mean: 3.71641783140002 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.46761785699691183,
            "unit": "iter/sec",
            "range": "stddev: 0.02479715156842268",
            "extra": "mean: 2.1384983166000096 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.37874836047087795,
            "unit": "iter/sec",
            "range": "stddev: 0.05270155771762603",
            "extra": "mean: 2.640275455599999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5644051731836597,
            "unit": "iter/sec",
            "range": "stddev: 0.2198933013231863",
            "extra": "mean: 1.7717768148000232 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.2379184279958231,
            "unit": "iter/sec",
            "range": "stddev: 0.20534932791229596",
            "extra": "mean: 4.203121247999991 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.26159284313288483,
            "unit": "iter/sec",
            "range": "stddev: 0.11449203959231961",
            "extra": "mean: 3.82273455200002 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.30953555358866536,
            "unit": "iter/sec",
            "range": "stddev: 0.0778157312053642",
            "extra": "mean: 3.2306466523999915 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.3140803544289348,
            "unit": "iter/sec",
            "range": "stddev: 0.25115117031494444",
            "extra": "mean: 3.183898597600012 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "660d8fd4df4d80a4d9b87528475713424eb8087b",
          "message": "Merge pull request #1449 from procrastinate-org/renovate/all\n\nUpdate all dependencies",
          "timestamp": "2025-09-06T02:49:57Z",
          "tree_id": "70c4a44d88274d2cd11fb8a50878f8521bc68234",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/660d8fd4df4d80a4d9b87528475713424eb8087b"
        },
        "date": 1757127215436,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2559023545270654,
            "unit": "iter/sec",
            "range": "stddev: 0.07689073657690527",
            "extra": "mean: 3.907740520200002 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.4822799171475047,
            "unit": "iter/sec",
            "range": "stddev: 0.05490010753081872",
            "extra": "mean: 2.073484639200001 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.35814457547144346,
            "unit": "iter/sec",
            "range": "stddev: 0.22005010494513788",
            "extra": "mean: 2.7921684942000042 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6909984882480166,
            "unit": "iter/sec",
            "range": "stddev: 0.014423801922910472",
            "extra": "mean: 1.4471811690000038 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.221134587283232,
            "unit": "iter/sec",
            "range": "stddev: 0.13680637454289768",
            "extra": "mean: 4.522132933999996 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.25903921725063667,
            "unit": "iter/sec",
            "range": "stddev: 0.11717365357919184",
            "extra": "mean: 3.860419324200001 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.30215325172293794,
            "unit": "iter/sec",
            "range": "stddev: 0.1162625254201356",
            "extra": "mean: 3.3095788124000025 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.3261771343453494,
            "unit": "iter/sec",
            "range": "stddev: 0.2768306456004095",
            "extra": "mean: 3.065818828800002 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "660d8fd4df4d80a4d9b87528475713424eb8087b",
          "message": "Merge pull request #1449 from procrastinate-org/renovate/all\n\nUpdate all dependencies",
          "timestamp": "2025-09-06T02:49:57Z",
          "tree_id": "70c4a44d88274d2cd11fb8a50878f8521bc68234",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/660d8fd4df4d80a4d9b87528475713424eb8087b"
        },
        "date": 1757277297219,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2702857277649408,
            "unit": "iter/sec",
            "range": "stddev: 0.06283854458044333",
            "extra": "mean: 3.699788398999999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5186038368015956,
            "unit": "iter/sec",
            "range": "stddev: 0.013694640647644666",
            "extra": "mean: 1.9282541490000085 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.36974193082891915,
            "unit": "iter/sec",
            "range": "stddev: 0.16906220103943226",
            "extra": "mean: 2.704589110999973 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6176065167412628,
            "unit": "iter/sec",
            "range": "stddev: 0.1990775323683546",
            "extra": "mean: 1.619153899600019 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.256388748799599,
            "unit": "iter/sec",
            "range": "stddev: 0.061738941811969705",
            "extra": "mean: 3.9003271582000254 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.27488385088414324,
            "unit": "iter/sec",
            "range": "stddev: 0.09206422153691282",
            "extra": "mean: 3.637900141399996 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3240080430919382,
            "unit": "iter/sec",
            "range": "stddev: 0.23873513692669193",
            "extra": "mean: 3.0863431365999987 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.3034110778648025,
            "unit": "iter/sec",
            "range": "stddev: 0.14743026530738101",
            "extra": "mean: 3.2958585659999926 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0ece824926a898f15080eac85cfade57178a316a",
          "message": "Merge pull request #1452 from procrastinate-org/renovate/lock-file-maintenance\n\nLock file maintenance",
          "timestamp": "2025-09-08T11:40:57Z",
          "tree_id": "7a624a157603bc97aee62cad44c73882ea0aded5",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/0ece824926a898f15080eac85cfade57178a316a"
        },
        "date": 1757331877577,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.27306024612487545,
            "unit": "iter/sec",
            "range": "stddev: 0.10046488183700622",
            "extra": "mean: 3.6621954832000028 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5132316764026565,
            "unit": "iter/sec",
            "range": "stddev: 0.03363338273773515",
            "extra": "mean: 1.9484378030000016 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.35548785054662063,
            "unit": "iter/sec",
            "range": "stddev: 0.15462827890747624",
            "extra": "mean: 2.8130356591999885 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6111937565339275,
            "unit": "iter/sec",
            "range": "stddev: 0.1882319955564408",
            "extra": "mean: 1.636142367800005 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.24674621366708868,
            "unit": "iter/sec",
            "range": "stddev: 0.2408958443780942",
            "extra": "mean: 4.052747092399988 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.27363320554911913,
            "unit": "iter/sec",
            "range": "stddev: 0.11254991119544498",
            "extra": "mean: 3.6545272274000125 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3316610999908128,
            "unit": "iter/sec",
            "range": "stddev: 0.10729818166053585",
            "extra": "mean: 3.0151259826000114 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.3409174435336712,
            "unit": "iter/sec",
            "range": "stddev: 0.1158141166279907",
            "extra": "mean: 2.9332614654000055 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "453bac747ea1d5b1c2dac96dfde6a0c22fd47ada",
          "message": "Merge pull request #1459 from procrastinate-org/renovate/all\n\nUpdate all dependencies",
          "timestamp": "2025-09-20T01:28:10Z",
          "tree_id": "0f123740777fee1e8328cfe9d8035e88142db71a",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/453bac747ea1d5b1c2dac96dfde6a0c22fd47ada"
        },
        "date": 1758331897664,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.28215794367786223,
            "unit": "iter/sec",
            "range": "stddev: 0.0867278601588399",
            "extra": "mean: 3.5441142891999986 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.508806096903788,
            "unit": "iter/sec",
            "range": "stddev: 0.01633722718554236",
            "extra": "mean: 1.9653852540000003 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.37500338989001786,
            "unit": "iter/sec",
            "range": "stddev: 0.23465024994664566",
            "extra": "mean: 2.6666425610000033 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6168960938011889,
            "unit": "iter/sec",
            "range": "stddev: 0.22184444227633218",
            "extra": "mean: 1.6210185314 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.24371292867135777,
            "unit": "iter/sec",
            "range": "stddev: 0.23439730983194917",
            "extra": "mean: 4.103188146199995 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.28308495427268066,
            "unit": "iter/sec",
            "range": "stddev: 0.07880357653585097",
            "extra": "mean: 3.5325084746000073 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.35285589533532563,
            "unit": "iter/sec",
            "range": "stddev: 0.08013598022977413",
            "extra": "mean: 2.8340181168000074 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.3313888145322166,
            "unit": "iter/sec",
            "range": "stddev: 0.2590495500887215",
            "extra": "mean: 3.017603359399999 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "217220f7dd7a48de6e557373fe07a4c9da02409c",
          "message": "Merge pull request #1460 from procrastinate-org/renovate/all\n\nUpdate all dependencies",
          "timestamp": "2025-09-20T01:35:13Z",
          "tree_id": "0f123740777fee1e8328cfe9d8035e88142db71a",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/217220f7dd7a48de6e557373fe07a4c9da02409c"
        },
        "date": 1758332334040,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.26016751288472656,
            "unit": "iter/sec",
            "range": "stddev: 0.09974786310056276",
            "extra": "mean: 3.8436774404000005 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.4668526858249021,
            "unit": "iter/sec",
            "range": "stddev: 0.03669435832258878",
            "extra": "mean: 2.1420033136 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.36430981069628987,
            "unit": "iter/sec",
            "range": "stddev: 0.1332045909774853",
            "extra": "mean: 2.7449164712 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5757696980756093,
            "unit": "iter/sec",
            "range": "stddev: 0.2145553706904258",
            "extra": "mean: 1.736805537600003 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.24730234521238245,
            "unit": "iter/sec",
            "range": "stddev: 0.08474485373055247",
            "extra": "mean: 4.043633306999993 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2590633921114903,
            "unit": "iter/sec",
            "range": "stddev: 0.08587460148667242",
            "extra": "mean: 3.8600590838000017 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.297475274436902,
            "unit": "iter/sec",
            "range": "stddev: 0.14419034386474916",
            "extra": "mean: 3.3616239261999965 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.3102912074573083,
            "unit": "iter/sec",
            "range": "stddev: 0.21005210687804285",
            "extra": "mean: 3.2227790410000123 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4cf201624aa5b74ae6e0c260171c2e91dc38329e",
          "message": "Merge pull request #1465 from jakajancar/clamp-datetime-from-timedelta-params",
          "timestamp": "2025-09-26T07:45:09+02:00",
          "tree_id": "4c8511c706255a15475f48638aaccffc9331dc8e",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/4cf201624aa5b74ae6e0c260171c2e91dc38329e"
        },
        "date": 1758865735637,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2713709884191587,
            "unit": "iter/sec",
            "range": "stddev: 0.10351649870711391",
            "extra": "mean: 3.6849922897999816 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5031947112143373,
            "unit": "iter/sec",
            "range": "stddev: 0.058433258199990776",
            "extra": "mean: 1.9873022861999972 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.37262834256085803,
            "unit": "iter/sec",
            "range": "stddev: 0.1249087496638319",
            "extra": "mean: 2.68363912719999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5944268660333475,
            "unit": "iter/sec",
            "range": "stddev: 0.20061452847253372",
            "extra": "mean: 1.682292738000001 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.243898978300146,
            "unit": "iter/sec",
            "range": "stddev: 0.2757150328853065",
            "extra": "mean: 4.100058175599997 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.23742859312387307,
            "unit": "iter/sec",
            "range": "stddev: 0.1288660753139197",
            "extra": "mean: 4.211792635600011 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3344220905100577,
            "unit": "iter/sec",
            "range": "stddev: 0.09927438488476178",
            "extra": "mean: 2.9902330868000035 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.3188245918767125,
            "unit": "iter/sec",
            "range": "stddev: 0.2355325376183478",
            "extra": "mean: 3.136520913000004 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7873c2c624ccacbe9ab673d474f394b5f706ebe3",
          "message": "Merge pull request #1468 from procrastinate-org/renovate/major-all\n\nUpdate postgres Docker tag to v18",
          "timestamp": "2025-09-27T00:40:55Z",
          "tree_id": "5333bb4b4e909c51ad6c4737ca1588cf89131293",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/7873c2c624ccacbe9ab673d474f394b5f706ebe3"
        },
        "date": 1758933868825,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.27674749589636183,
            "unit": "iter/sec",
            "range": "stddev: 0.08536879392824659",
            "extra": "mean: 3.613402162 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5230378299645647,
            "unit": "iter/sec",
            "range": "stddev: 0.02815333068461643",
            "extra": "mean: 1.9119075957999996 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.37767185530817793,
            "unit": "iter/sec",
            "range": "stddev: 0.19958988247847873",
            "extra": "mean: 2.6478012219999982 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.7410457747232664,
            "unit": "iter/sec",
            "range": "stddev: 0.02219360328550737",
            "extra": "mean: 1.3494443044000035 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.2425610778729385,
            "unit": "iter/sec",
            "range": "stddev: 0.1350762949425182",
            "extra": "mean: 4.122672972800001 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2694985410220822,
            "unit": "iter/sec",
            "range": "stddev: 0.10457451595527173",
            "extra": "mean: 3.710595226999993 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.32721005340198533,
            "unit": "iter/sec",
            "range": "stddev: 0.23239484415299624",
            "extra": "mean: 3.056140817200003 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.3201892806770944,
            "unit": "iter/sec",
            "range": "stddev: 0.11137423825980158",
            "extra": "mean: 3.123152648600012 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5858e479f3565345562076c5e97b18e5d811afd8",
          "message": "Merge pull request #1467 from procrastinate-org/renovate/all\n\nUpdate all dependencies",
          "timestamp": "2025-09-27T02:42:57+02:00",
          "tree_id": "8ccae731840c1b2c246ffd70ea8e6c312e349cf9",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/5858e479f3565345562076c5e97b18e5d811afd8"
        },
        "date": 1758933999942,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2662367640680273,
            "unit": "iter/sec",
            "range": "stddev: 0.06601061264960884",
            "extra": "mean: 3.7560552672000087 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5128162476620345,
            "unit": "iter/sec",
            "range": "stddev: 0.007372157667087631",
            "extra": "mean: 1.9500162184000032 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.37232579372235813,
            "unit": "iter/sec",
            "range": "stddev: 0.10797170739658539",
            "extra": "mean: 2.6858198300000025 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.588545131971362,
            "unit": "iter/sec",
            "range": "stddev: 0.27341100080103564",
            "extra": "mean: 1.6991050399999892 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.24466154729221518,
            "unit": "iter/sec",
            "range": "stddev: 0.23086896100113527",
            "extra": "mean: 4.08727898219999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.26352668399243523,
            "unit": "iter/sec",
            "range": "stddev: 0.0869767438312052",
            "extra": "mean: 3.7946821355999987 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3040047215707782,
            "unit": "iter/sec",
            "range": "stddev: 0.12357507431642775",
            "extra": "mean: 3.2894225946000004 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.3208519934430346,
            "unit": "iter/sec",
            "range": "stddev: 0.2217396879532629",
            "extra": "mean: 3.1167018451999864 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "18fc18072a3573afc769ce6c92723baf7aedc988",
          "message": "Merge pull request #1470 from procrastinate-org/renovate/major-all\n\nUpdate astral-sh/setup-uv action to v7",
          "timestamp": "2025-10-11T01:40:13Z",
          "tree_id": "5a5f42a05ae3881c4c5a8b9039ef31cc5f2363cb",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/18fc18072a3573afc769ce6c92723baf7aedc988"
        },
        "date": 1760147026564,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.261702906615826,
            "unit": "iter/sec",
            "range": "stddev: 0.1581160779293356",
            "extra": "mean: 3.8211268378 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.4959880856471954,
            "unit": "iter/sec",
            "range": "stddev: 0.015014628569524758",
            "extra": "mean: 2.0161774626000124 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3466576398699686,
            "unit": "iter/sec",
            "range": "stddev: 0.29588011408853976",
            "extra": "mean: 2.8846904986000026 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.577253402034234,
            "unit": "iter/sec",
            "range": "stddev: 0.2845098558716476",
            "extra": "mean: 1.7323414578000098 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.23074856488870918,
            "unit": "iter/sec",
            "range": "stddev: 0.18570504233538374",
            "extra": "mean: 4.3337214274000075 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.26585494356434985,
            "unit": "iter/sec",
            "range": "stddev: 0.10351603193943935",
            "extra": "mean: 3.7614497086000256 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.32962904349498273,
            "unit": "iter/sec",
            "range": "stddev: 0.10525823999857557",
            "extra": "mean: 3.0337132596000176 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.2990380584464874,
            "unit": "iter/sec",
            "range": "stddev: 0.2400678949742848",
            "extra": "mean: 3.344055954600003 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f65a9ad7412f3d9e83f7d948f93d24193e86ebcb",
          "message": "Merge pull request #1471 from procrastinate-org/renovate/major-all\n\nUpdate all dependencies (major)",
          "timestamp": "2025-10-25T01:36:23Z",
          "tree_id": "d5b1d4be3710668ddd82f69414eb17ff877256af",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/f65a9ad7412f3d9e83f7d948f93d24193e86ebcb"
        },
        "date": 1761356414213,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.257141694311381,
            "unit": "iter/sec",
            "range": "stddev: 0.13232419551688268",
            "extra": "mean: 3.888906474999999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.45830139563814537,
            "unit": "iter/sec",
            "range": "stddev: 0.10958615048433021",
            "extra": "mean: 2.1819702264 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3561277710724148,
            "unit": "iter/sec",
            "range": "stddev: 0.18236684161640926",
            "extra": "mean: 2.807980958599998 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5639159387368984,
            "unit": "iter/sec",
            "range": "stddev: 0.25521983103567114",
            "extra": "mean: 1.7733139485999914 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.22392520318945833,
            "unit": "iter/sec",
            "range": "stddev: 0.08601087001578109",
            "extra": "mean: 4.465776901200002 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.25601473229198934,
            "unit": "iter/sec",
            "range": "stddev: 0.08491604078551591",
            "extra": "mean: 3.9060252160000006 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3002044999958678,
            "unit": "iter/sec",
            "range": "stddev: 0.14971928827601186",
            "extra": "mean: 3.331062658999997 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.3176016684119227,
            "unit": "iter/sec",
            "range": "stddev: 0.15967870229889866",
            "extra": "mean: 3.1485980694000033 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kai.schlamp@gmail.com",
            "name": "Kai Schlamp",
            "username": "medihack"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "58b44e733e133f9a7dead14f74fe631ff825d639",
          "message": "Merge pull request #1478 from procrastinate-org/fix-devcontainer-setup\n\nFix devcontainer setup",
          "timestamp": "2025-11-09T02:17:31+01:00",
          "tree_id": "0150f41659210012c1f643d8cb4af93d5442bf16",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/58b44e733e133f9a7dead14f74fe631ff825d639"
        },
        "date": 1762651253058,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2784807786779719,
            "unit": "iter/sec",
            "range": "stddev: 0.05603105069611245",
            "extra": "mean: 3.5909121080000093 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5282647503147554,
            "unit": "iter/sec",
            "range": "stddev: 0.010789404874090105",
            "extra": "mean: 1.8929902087999835 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.37396419162606176,
            "unit": "iter/sec",
            "range": "stddev: 0.24808849853372095",
            "extra": "mean: 2.6740528167999855 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6027516040123374,
            "unit": "iter/sec",
            "range": "stddev: 0.2803753791332278",
            "extra": "mean: 1.6590582146000088 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.25469158826010874,
            "unit": "iter/sec",
            "range": "stddev: 0.11505291386782668",
            "extra": "mean: 3.9263173425999867 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2712136836383202,
            "unit": "iter/sec",
            "range": "stddev: 0.21179375989556187",
            "extra": "mean: 3.6871295967999913 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.334302325517252,
            "unit": "iter/sec",
            "range": "stddev: 0.03353046602564014",
            "extra": "mean: 2.9913043484000355 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.35202186423231646,
            "unit": "iter/sec",
            "range": "stddev: 0.07254289859771983",
            "extra": "mean: 2.840732640799979 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "56b0f75354cf9d93fd7cec888aca8840d17cc1d9",
          "message": "Merge pull request #1481 from procrastinate-org/renovate/major-all\n\nUpdate actions/checkout action to v6",
          "timestamp": "2025-11-22T02:46:49Z",
          "tree_id": "99a3b8b24eea95e37df02c52abc90f89cf256a95",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/56b0f75354cf9d93fd7cec888aca8840d17cc1d9"
        },
        "date": 1763779819511,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.268000208144827,
            "unit": "iter/sec",
            "range": "stddev: 0.11277958948449299",
            "extra": "mean: 3.731340385600004 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.49514632949156767,
            "unit": "iter/sec",
            "range": "stddev: 0.038424550758831555",
            "extra": "mean: 2.019604994400004 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3546232837633201,
            "unit": "iter/sec",
            "range": "stddev: 0.2811624427481662",
            "extra": "mean: 2.819893802200005 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5818735250575366,
            "unit": "iter/sec",
            "range": "stddev: 0.2685487262649753",
            "extra": "mean: 1.71858652599999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.2388689729175542,
            "unit": "iter/sec",
            "range": "stddev: 0.1736293397408656",
            "extra": "mean: 4.186395527999991 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.268865932189385,
            "unit": "iter/sec",
            "range": "stddev: 0.09540847554046515",
            "extra": "mean: 3.719325806200004 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3286971068127271,
            "unit": "iter/sec",
            "range": "stddev: 0.15250347584888613",
            "extra": "mean: 3.0423145785999965 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.3143563576750953,
            "unit": "iter/sec",
            "range": "stddev: 0.23474772905683483",
            "extra": "mean: 3.1811031512 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8cb92c92cefdf92157e3210afa0f4a49ca1ffe6f",
          "message": "Merge pull request #1463 from woolfred/stop-worker-when-side-task-fails",
          "timestamp": "2025-12-08T17:58:35+01:00",
          "tree_id": "e8361d9ba433d9499124f196e5b0c3151304c00c",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/8cb92c92cefdf92157e3210afa0f4a49ca1ffe6f"
        },
        "date": 1765213318386,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2837337148150226,
            "unit": "iter/sec",
            "range": "stddev: 0.05468518686266896",
            "extra": "mean: 3.524431351600003 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5286119926094835,
            "unit": "iter/sec",
            "range": "stddev: 0.02470002724010722",
            "extra": "mean: 1.8917467140000326 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3665813830499832,
            "unit": "iter/sec",
            "range": "stddev: 0.28143594885782947",
            "extra": "mean: 2.727907215800019 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.609058143444897,
            "unit": "iter/sec",
            "range": "stddev: 0.2694610793925524",
            "extra": "mean: 1.6418793686000073 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.25231797533470623,
            "unit": "iter/sec",
            "range": "stddev: 0.20379611865463038",
            "extra": "mean: 3.9632531081999787 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.27959357429418236,
            "unit": "iter/sec",
            "range": "stddev: 0.09155561491375494",
            "extra": "mean: 3.576620108399993 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3202610316387475,
            "unit": "iter/sec",
            "range": "stddev: 0.08956312780073745",
            "extra": "mean: 3.1224529406000103 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.3479419684784691,
            "unit": "iter/sec",
            "range": "stddev: 0.10255257137712331",
            "extra": "mean: 2.874042485799987 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cf843eb6302b52496ac4624f14503b273566f13c",
          "message": "Merge pull request #1487 from procrastinate-org/upgrade-2026",
          "timestamp": "2026-01-18T00:07:46+01:00",
          "tree_id": "0b24f7c3f5f836ffe685c3126ffa54c072497424",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/cf843eb6302b52496ac4624f14503b273566f13c"
        },
        "date": 1768691478929,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2687886873531537,
            "unit": "iter/sec",
            "range": "stddev: 0.04448598994434014",
            "extra": "mean: 3.720394670799999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5210915245218274,
            "unit": "iter/sec",
            "range": "stddev: 0.02106194024226",
            "extra": "mean: 1.919048675600004 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.35603854089462644,
            "unit": "iter/sec",
            "range": "stddev: 0.27699603180846466",
            "extra": "mean: 2.8086846932000014 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6193025420221636,
            "unit": "iter/sec",
            "range": "stddev: 0.26652725407946803",
            "extra": "mean: 1.6147196759999929 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.23645990482551518,
            "unit": "iter/sec",
            "range": "stddev: 0.20166469453790073",
            "extra": "mean: 4.229046783800004 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2684523906217485,
            "unit": "iter/sec",
            "range": "stddev: 0.030664087770288458",
            "extra": "mean: 3.7250552981999987 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3247067440800214,
            "unit": "iter/sec",
            "range": "stddev: 0.10890039131125856",
            "extra": "mean: 3.0797019718 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.311624436416844,
            "unit": "iter/sec",
            "range": "stddev: 0.15311369862016572",
            "extra": "mean: 3.208990962000013 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f0fd0e00596c5cfe137c4de42be0dbf92804e781",
          "message": "Merge pull request #1490 from procrastinate-org/fix-sphinx",
          "timestamp": "2026-01-18T00:55:32+01:00",
          "tree_id": "9c9ff7317ab4024fe11114da1ed8bce2b605dca9",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/f0fd0e00596c5cfe137c4de42be0dbf92804e781"
        },
        "date": 1768694371733,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.24978837747563695,
            "unit": "iter/sec",
            "range": "stddev: 0.07794927258767897",
            "extra": "mean: 4.0033888289999995 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.4530506487735384,
            "unit": "iter/sec",
            "range": "stddev: 0.04051659819635787",
            "extra": "mean: 2.2072587308000067 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.19537756559088496,
            "unit": "iter/sec",
            "range": "stddev: 4.803759993652969",
            "extra": "mean: 5.118294912600004 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5363852334323123,
            "unit": "iter/sec",
            "range": "stddev: 0.24741731632973354",
            "extra": "mean: 1.8643317110000055 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.21824210968355098,
            "unit": "iter/sec",
            "range": "stddev: 0.13328881748653953",
            "extra": "mean: 4.582067142999994 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2406067922055136,
            "unit": "iter/sec",
            "range": "stddev: 0.04176507239662475",
            "extra": "mean: 4.156158647200004 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3050958062427386,
            "unit": "iter/sec",
            "range": "stddev: 0.13431447740106967",
            "extra": "mean: 3.277658950200009 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.31349424287667166,
            "unit": "iter/sec",
            "range": "stddev: 0.14449706934840473",
            "extra": "mean: 3.1898512419999974 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f1bb95ffbcf5819f59cb2db54c5907a0be47c41c",
          "message": "Merge pull request #1489 from procrastinate-org/post-3.7-release",
          "timestamp": "2026-01-18T01:00:23+01:00",
          "tree_id": "a70fc1b9b05c16ca6915d40c46aeab26c2981ae3",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/f1bb95ffbcf5819f59cb2db54c5907a0be47c41c"
        },
        "date": 1768694638101,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.26070899749297916,
            "unit": "iter/sec",
            "range": "stddev: 0.1314356644779522",
            "extra": "mean: 3.835694240000021 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.515752046660263,
            "unit": "iter/sec",
            "range": "stddev: 0.017646793615002543",
            "extra": "mean: 1.938916203000008 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3454863734193617,
            "unit": "iter/sec",
            "range": "stddev: 0.28757658363002164",
            "extra": "mean: 2.894470164199993 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6499935949891071,
            "unit": "iter/sec",
            "range": "stddev: 0.20157487274778385",
            "extra": "mean: 1.538476698400018 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.24439327960778753,
            "unit": "iter/sec",
            "range": "stddev: 0.06991780002002047",
            "extra": "mean: 4.091765541199993 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2549969799139439,
            "unit": "iter/sec",
            "range": "stddev: 0.1269655297331631",
            "extra": "mean: 3.921615072999998 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3111199917118562,
            "unit": "iter/sec",
            "range": "stddev: 0.21118991974349274",
            "extra": "mean: 3.2141939658000185 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.30716691361959886,
            "unit": "iter/sec",
            "range": "stddev: 0.14729878363291865",
            "extra": "mean: 3.2555589670000016 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "077d28293d0093ed298de01795613be37c7f04cf",
          "message": "Merge pull request #1491 from procrastinate-org/patch-1",
          "timestamp": "2026-01-18T01:07:45+01:00",
          "tree_id": "183c13b2ff53c74e830c002c764fb1090ed7a8fd",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/077d28293d0093ed298de01795613be37c7f04cf"
        },
        "date": 1768695076790,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2639930657980484,
            "unit": "iter/sec",
            "range": "stddev: 0.1694922342602108",
            "extra": "mean: 3.7879782825999997 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.4933714396540288,
            "unit": "iter/sec",
            "range": "stddev: 0.04125466160681601",
            "extra": "mean: 2.0268704663999983 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.35266140329208656,
            "unit": "iter/sec",
            "range": "stddev: 0.27081887321219494",
            "extra": "mean: 2.8355810720000023 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5908804905475633,
            "unit": "iter/sec",
            "range": "stddev: 0.23031140894984994",
            "extra": "mean: 1.6923896050000053 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.24252439938049977,
            "unit": "iter/sec",
            "range": "stddev: 0.09414720564446609",
            "extra": "mean: 4.1232964706000015 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2655387861829784,
            "unit": "iter/sec",
            "range": "stddev: 0.04690342877564031",
            "extra": "mean: 3.765928188400005 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3256002229984879,
            "unit": "iter/sec",
            "range": "stddev: 0.1734501377017817",
            "extra": "mean: 3.071250967799995 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.30787344726116633,
            "unit": "iter/sec",
            "range": "stddev: 0.1539564550646712",
            "extra": "mean: 3.248087838999993 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "408dba669198259610540e529ee33f7b7b674cf6",
          "message": "Merge pull request #1492 from procrastinate-org/pre-commit",
          "timestamp": "2026-01-18T01:10:35+01:00",
          "tree_id": "8bab4ad627a82e6554885b2f0c70d1bf65104ca2",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/408dba669198259610540e529ee33f7b7b674cf6"
        },
        "date": 1768695244258,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2753868879255973,
            "unit": "iter/sec",
            "range": "stddev: 0.0872635347950051",
            "extra": "mean: 3.631254950200008 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5077110633872559,
            "unit": "iter/sec",
            "range": "stddev: 0.021862312464410963",
            "extra": "mean: 1.9696242058000053 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3620521760080123,
            "unit": "iter/sec",
            "range": "stddev: 0.28923663304892205",
            "extra": "mean: 2.7620328401999985 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6043956466036727,
            "unit": "iter/sec",
            "range": "stddev: 0.2603677237249801",
            "extra": "mean: 1.6545453390000033 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.2476122533868982,
            "unit": "iter/sec",
            "range": "stddev: 0.12017354162112961",
            "extra": "mean: 4.038572349800006 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.27330919447979074,
            "unit": "iter/sec",
            "range": "stddev: 0.058123876571934",
            "extra": "mean: 3.6588597098000037 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3453434739114286,
            "unit": "iter/sec",
            "range": "stddev: 0.03922385763271299",
            "extra": "mean: 2.895667865600012 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.3271522886773181,
            "unit": "iter/sec",
            "range": "stddev: 0.1548976223110919",
            "extra": "mean: 3.0566804348000005 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2030b972e1dd161f64e151ac30da032078acfa2a",
          "message": "Merge pull request #1469 from procrastinate-org/renovate/all\n\nUpdate all dependencies",
          "timestamp": "2026-01-18T00:11:29Z",
          "tree_id": "0e507eb6c928cb801a7b15196b985588128867d0",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/2030b972e1dd161f64e151ac30da032078acfa2a"
        },
        "date": 1768695339119,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.25359763378204003,
            "unit": "iter/sec",
            "range": "stddev: 0.1051544120962434",
            "extra": "mean: 3.9432544581999993 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.49604473152812834,
            "unit": "iter/sec",
            "range": "stddev: 0.03510414230696509",
            "extra": "mean: 2.0159472249999992 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3441551780510955,
            "unit": "iter/sec",
            "range": "stddev: 0.22676070778586335",
            "extra": "mean: 2.905666001199998 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5981499284680839,
            "unit": "iter/sec",
            "range": "stddev: 0.24872611625444707",
            "extra": "mean: 1.6718216493999933 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.22257087837550513,
            "unit": "iter/sec",
            "range": "stddev: 0.1886656099236802",
            "extra": "mean: 4.492950772799998 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.25085373949966094,
            "unit": "iter/sec",
            "range": "stddev: 0.1931926933099231",
            "extra": "mean: 3.9863866569999913 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.28785501999072655,
            "unit": "iter/sec",
            "range": "stddev: 0.17657983389553528",
            "extra": "mean: 3.4739710290000003 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.2887611104547821,
            "unit": "iter/sec",
            "range": "stddev: 0.193823731869401",
            "extra": "mean: 3.463070212000008 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c1449735ce97b1d3abfaee2b11bc44cd753d3f50",
          "message": "Merge pull request #1484 from procrastinate-org/renovate/major-all\n\nUpdate all dependencies (major)",
          "timestamp": "2026-01-18T00:16:53Z",
          "tree_id": "c63cd7f2249037222936e891f86a6c0dca4d11b5",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/c1449735ce97b1d3abfaee2b11bc44cd753d3f50"
        },
        "date": 1768695633007,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.25867152798057336,
            "unit": "iter/sec",
            "range": "stddev: 0.08488996617838816",
            "extra": "mean: 3.865906726600005 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.4873178130704534,
            "unit": "iter/sec",
            "range": "stddev: 0.05256047956118728",
            "extra": "mean: 2.0520489364000043 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3511040810717542,
            "unit": "iter/sec",
            "range": "stddev: 0.19636709558831825",
            "extra": "mean: 2.8481582924000035 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5640375099541406,
            "unit": "iter/sec",
            "range": "stddev: 0.22937013043223253",
            "extra": "mean: 1.7729317330000014 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.22284397569272396,
            "unit": "iter/sec",
            "range": "stddev: 0.11489169249172794",
            "extra": "mean: 4.4874446208 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2586086487071846,
            "unit": "iter/sec",
            "range": "stddev: 0.04943777360577147",
            "extra": "mean: 3.8668467005999956 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3182613465335893,
            "unit": "iter/sec",
            "range": "stddev: 0.11801047538160797",
            "extra": "mean: 3.1420717938000053 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.32266789541371826,
            "unit": "iter/sec",
            "range": "stddev: 0.1448551078162428",
            "extra": "mean: 3.0991617518000054 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c4ba471bc3e371b9da421efa80776162755abe51",
          "message": "Merge pull request #1486 from legau/legau-patch-1",
          "timestamp": "2026-01-20T00:33:56+01:00",
          "tree_id": "c7edaa947f8317e247018ddff390828c86deb7ee",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/c4ba471bc3e371b9da421efa80776162755abe51"
        },
        "date": 1768865848890,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2672119522596267,
            "unit": "iter/sec",
            "range": "stddev: 0.1296844295432633",
            "extra": "mean: 3.7423475691999983 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.488791285042134,
            "unit": "iter/sec",
            "range": "stddev: 0.02047926132011943",
            "extra": "mean: 2.0458629901999985 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.35424709006395305,
            "unit": "iter/sec",
            "range": "stddev: 0.28502400424160906",
            "extra": "mean: 2.8228883964000033 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5771246367257826,
            "unit": "iter/sec",
            "range": "stddev: 0.27397027452738454",
            "extra": "mean: 1.7327279695999949 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.23693594642211468,
            "unit": "iter/sec",
            "range": "stddev: 0.1940652255731087",
            "extra": "mean: 4.220549963399998 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.269814744574722,
            "unit": "iter/sec",
            "range": "stddev: 0.043398597969075754",
            "extra": "mean: 3.706246675199998 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.327452735507358,
            "unit": "iter/sec",
            "range": "stddev: 0.11647663675125541",
            "extra": "mean: 3.0538758470000005 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.31580810168825013,
            "unit": "iter/sec",
            "range": "stddev: 0.15228371865753693",
            "extra": "mean: 3.1664798802000007 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6b16d518852e178e42ebd96594081ce11cd10ae5",
          "message": "Merge pull request #1493 from procrastinate-org/renovate/lock-file-maintenance\n\nLock file maintenance",
          "timestamp": "2026-01-20T00:43:22+01:00",
          "tree_id": "b7ea1782b5eadee0eda71f13a56ba19231f60b17",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/6b16d518852e178e42ebd96594081ce11cd10ae5"
        },
        "date": 1768866390601,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.3229317334375646,
            "unit": "iter/sec",
            "range": "stddev: 0.12523532537902152",
            "extra": "mean: 3.096629709800072 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.589245497638642,
            "unit": "iter/sec",
            "range": "stddev: 0.04824012810718462",
            "extra": "mean: 1.697085517000005 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.4109586466805902,
            "unit": "iter/sec",
            "range": "stddev: 0.3042398247252681",
            "extra": "mean: 2.4333348575999936 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6716444383463672,
            "unit": "iter/sec",
            "range": "stddev: 0.30520461645058333",
            "extra": "mean: 1.4888830203999988 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.2717022574999192,
            "unit": "iter/sec",
            "range": "stddev: 0.13178670775154644",
            "extra": "mean: 3.6804994158000226 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.29646706158729835,
            "unit": "iter/sec",
            "range": "stddev: 0.19236797351636353",
            "extra": "mean: 3.373055996999983 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3959853177764534,
            "unit": "iter/sec",
            "range": "stddev: 0.04157410128961297",
            "extra": "mean: 2.52534615579998 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.3805361811812383,
            "unit": "iter/sec",
            "range": "stddev: 0.15039430761010586",
            "extra": "mean: 2.6278710132000014 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c61d221487fb388eb51e885e0441528020f3cba1",
          "message": "Merge pull request #1496 from ducdetronquito/fix-missing-packaging-dependency",
          "timestamp": "2026-01-22T21:32:55+01:00",
          "tree_id": "2d9da25adfcb9d7fdc16024b0ea71de0f1e44d0e",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/c61d221487fb388eb51e885e0441528020f3cba1"
        },
        "date": 1769114184317,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.27374259729466643,
            "unit": "iter/sec",
            "range": "stddev: 0.14875360045042543",
            "extra": "mean: 3.6530668221999947 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5383402552802147,
            "unit": "iter/sec",
            "range": "stddev: 0.029745318034936845",
            "extra": "mean: 1.8575612546000002 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3739295003236698,
            "unit": "iter/sec",
            "range": "stddev: 0.26388476576891046",
            "extra": "mean: 2.6743009020000015 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6174888039001745,
            "unit": "iter/sec",
            "range": "stddev: 0.28238964661614757",
            "extra": "mean: 1.6194625614000018 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.24865795732191617,
            "unit": "iter/sec",
            "range": "stddev: 0.18477822842957511",
            "extra": "mean: 4.021588574000009 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.26768487468624613,
            "unit": "iter/sec",
            "range": "stddev: 0.22938844956173599",
            "extra": "mean: 3.735735914000003 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.33094267118754495,
            "unit": "iter/sec",
            "range": "stddev: 0.05319914460506515",
            "extra": "mean: 3.0216713862000004 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.3477196754955476,
            "unit": "iter/sec",
            "range": "stddev: 0.06224496007897373",
            "extra": "mean: 2.8758798264000007 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9159e9e8662c396820f7d495faac44d1cc9a8def",
          "message": "Merge pull request #1497 from procrastinate-org/renovate/all\n\nchore(deps): update pre-commit hook astral-sh/ruff-pre-commit to v0.14.14",
          "timestamp": "2026-01-24T01:30:25Z",
          "tree_id": "2d9da25adfcb9d7fdc16024b0ea71de0f1e44d0e",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/9159e9e8662c396820f7d495faac44d1cc9a8def"
        },
        "date": 1769218415902,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.32162152774725156,
            "unit": "iter/sec",
            "range": "stddev: 0.15997561445436237",
            "extra": "mean: 3.1092446050000007 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5759526882199035,
            "unit": "iter/sec",
            "range": "stddev: 0.07719089528358716",
            "extra": "mean: 1.736253724400001 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.4089111428233914,
            "unit": "iter/sec",
            "range": "stddev: 0.2734424144819319",
            "extra": "mean: 2.445519075600001 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.672290838752291,
            "unit": "iter/sec",
            "range": "stddev: 0.28323946016758467",
            "extra": "mean: 1.4874514754000017 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.27497702580148303,
            "unit": "iter/sec",
            "range": "stddev: 0.10373272916782236",
            "extra": "mean: 3.6366674528000034 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.29612391311682773,
            "unit": "iter/sec",
            "range": "stddev: 0.10956943078067777",
            "extra": "mean: 3.3769646952000016 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.38145561894423,
            "unit": "iter/sec",
            "range": "stddev: 0.08234477494344512",
            "extra": "mean: 2.621536950399997 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.3687965721128667,
            "unit": "iter/sec",
            "range": "stddev: 0.17126172846360393",
            "extra": "mean: 2.7115219490000015 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c34c5caa2a5a1b66062727d76c37804fe6c98f59",
          "message": "Merge pull request #1499 from procrastinate-org/renovate/lock-file-maintenance\n\nchore(deps): lock file maintenance",
          "timestamp": "2026-01-26T01:18:58Z",
          "tree_id": "2ea3479367f9a4e03d91a00d4a85a3be4d45de81",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/c34c5caa2a5a1b66062727d76c37804fe6c98f59"
        },
        "date": 1769390552455,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.26879833152222177,
            "unit": "iter/sec",
            "range": "stddev: 0.059266370499096756",
            "extra": "mean: 3.720261187400001 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5088007957986365,
            "unit": "iter/sec",
            "range": "stddev: 0.020921109530768735",
            "extra": "mean: 1.9654057309999984 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.35933093508685393,
            "unit": "iter/sec",
            "range": "stddev: 0.2721039453786289",
            "extra": "mean: 2.782949928200003 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5892329211182827,
            "unit": "iter/sec",
            "range": "stddev: 0.26352212365453614",
            "extra": "mean: 1.697121739399995 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.2357201187551075,
            "unit": "iter/sec",
            "range": "stddev: 0.17799594143825817",
            "extra": "mean: 4.2423192610000005 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.26709918101151775,
            "unit": "iter/sec",
            "range": "stddev: 0.0455318815820714",
            "extra": "mean: 3.743927615999985 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.33111240265388847,
            "unit": "iter/sec",
            "range": "stddev: 0.16266020248224125",
            "extra": "mean: 3.0201224477999973 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.31049541728971114,
            "unit": "iter/sec",
            "range": "stddev: 0.11620593784595627",
            "extra": "mean: 3.220659450400001 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7019150a85b80e8274d3a3ccd636411d3786470e",
          "message": "Merge pull request #1505 from procrastinate-org/renovate/pypi-django-vulnerability\n\nchore(deps): update dependency django to v6.0.2 [security]",
          "timestamp": "2026-02-03T19:30:53Z",
          "tree_id": "0ca541f875c74518add331d40d503e382ca57872",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/7019150a85b80e8274d3a3ccd636411d3786470e"
        },
        "date": 1770147269850,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2650227103698261,
            "unit": "iter/sec",
            "range": "stddev: 0.08418332535603265",
            "extra": "mean: 3.773261538999995 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5174266467938395,
            "unit": "iter/sec",
            "range": "stddev: 0.025089453478358476",
            "extra": "mean: 1.9326410925999995 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3486827124523337,
            "unit": "iter/sec",
            "range": "stddev: 0.2690133408273864",
            "extra": "mean: 2.867936849999995 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6131061836200942,
            "unit": "iter/sec",
            "range": "stddev: 0.24281634691516915",
            "extra": "mean: 1.6310388423999995 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.24753156988681124,
            "unit": "iter/sec",
            "range": "stddev: 0.03992937406751348",
            "extra": "mean: 4.039888732000003 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.26154651333076473,
            "unit": "iter/sec",
            "range": "stddev: 0.09320150723255742",
            "extra": "mean: 3.823411703199997 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3122344494793815,
            "unit": "iter/sec",
            "range": "stddev: 0.21058604946186346",
            "extra": "mean: 3.2027215499999953 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.3002984530409687,
            "unit": "iter/sec",
            "range": "stddev: 0.10612977948921448",
            "extra": "mean: 3.3300204842000083 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3c4c16e6701dc65924f5af7b0befc356d7f72635",
          "message": "Merge pull request #1506 from procrastinate-org/renovate/all\n\nchore(deps): update all dependencies",
          "timestamp": "2026-02-07T02:06:39Z",
          "tree_id": "1290d301230a5e370b1fd69dc09a3fd25ababf09",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/3c4c16e6701dc65924f5af7b0befc356d7f72635"
        },
        "date": 1770430213521,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.26057161221015107,
            "unit": "iter/sec",
            "range": "stddev: 0.16276605903679542",
            "extra": "mean: 3.8377165935999953 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5194030552501651,
            "unit": "iter/sec",
            "range": "stddev: 0.019229126534422863",
            "extra": "mean: 1.925287096200003 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.34967017915277987,
            "unit": "iter/sec",
            "range": "stddev: 0.2847415006268701",
            "extra": "mean: 2.8598378118 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6423650335570601,
            "unit": "iter/sec",
            "range": "stddev: 0.20362288564137143",
            "extra": "mean: 1.556747250799995 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.2481078393185093,
            "unit": "iter/sec",
            "range": "stddev: 0.10853521090977668",
            "extra": "mean: 4.030505455799994 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2619657699203508,
            "unit": "iter/sec",
            "range": "stddev: 0.11838617426158493",
            "extra": "mean: 3.8172926191999976 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.31727866498966883,
            "unit": "iter/sec",
            "range": "stddev: 0.18639626318082433",
            "extra": "mean: 3.151803478599993 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.3173695664085951,
            "unit": "iter/sec",
            "range": "stddev: 0.06838278612873253",
            "extra": "mean: 3.1509007348000013 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "828d0313d1b931d78e4f1a94a15ad0e9f536288a",
          "message": "Merge pull request #1507 from procrastinate-org/renovate/all\n\nchore(deps): update all dependencies",
          "timestamp": "2026-02-07T02:13:33Z",
          "tree_id": "1290d301230a5e370b1fd69dc09a3fd25ababf09",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/828d0313d1b931d78e4f1a94a15ad0e9f536288a"
        },
        "date": 1770430624621,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2601926698463285,
            "unit": "iter/sec",
            "range": "stddev: 0.20241153898414996",
            "extra": "mean: 3.843305811000005 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5162784838341093,
            "unit": "iter/sec",
            "range": "stddev: 0.0230772695109868",
            "extra": "mean: 1.9369391351999865 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3653990875537402,
            "unit": "iter/sec",
            "range": "stddev: 0.27265417235511946",
            "extra": "mean: 2.7367337085999908 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6104593131144345,
            "unit": "iter/sec",
            "range": "stddev: 0.2607306713657057",
            "extra": "mean: 1.6381108101999644 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.23636903927854164,
            "unit": "iter/sec",
            "range": "stddev: 0.18973502348095717",
            "extra": "mean: 4.230672523999988 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2698724192004268,
            "unit": "iter/sec",
            "range": "stddev: 0.04360258315581579",
            "extra": "mean: 3.705454610600009 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3257343454742798,
            "unit": "iter/sec",
            "range": "stddev: 0.12338494189987895",
            "extra": "mean: 3.069986367399997 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.30676207446795284,
            "unit": "iter/sec",
            "range": "stddev: 0.16434401516598968",
            "extra": "mean: 3.259855383799959 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bfd18865897e7fc8e7d08047cb9299b03b4745ba",
          "message": "Merge pull request #1509 from procrastinate-org/renovate/all\n\nchore(deps): update all dependencies",
          "timestamp": "2026-02-14T01:47:25Z",
          "tree_id": "208c896728a1d7584d41e7c3f4aa32307ea2bc9f",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/bfd18865897e7fc8e7d08047cb9299b03b4745ba"
        },
        "date": 1771033856691,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.25906864507069605,
            "unit": "iter/sec",
            "range": "stddev: 0.11072854761772029",
            "extra": "mean: 3.859980816000001 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5135590467578931,
            "unit": "iter/sec",
            "range": "stddev: 0.013620924857837672",
            "extra": "mean: 1.9471957631999999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.34519163916483914,
            "unit": "iter/sec",
            "range": "stddev: 0.24040569673636838",
            "extra": "mean: 2.896941543599991 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6386066669256287,
            "unit": "iter/sec",
            "range": "stddev: 0.2245717996490352",
            "extra": "mean: 1.565909113999993 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.24736501526756793,
            "unit": "iter/sec",
            "range": "stddev: 0.03387996337115176",
            "extra": "mean: 4.042608850399995 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2639337501240927,
            "unit": "iter/sec",
            "range": "stddev: 0.0498241619661488",
            "extra": "mean: 3.788829581400006 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3337112963939377,
            "unit": "iter/sec",
            "range": "stddev: 0.03785466563214997",
            "extra": "mean: 2.996602185200004 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.3062029372462132,
            "unit": "iter/sec",
            "range": "stddev: 0.15011035602463468",
            "extra": "mean: 3.2658079931999966 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8e6db5d9ca91c0a391525183c04659bf3047b64b",
          "message": "Merge pull request #1510 from procrastinate-org/renovate/all\n\nchore(deps): update all dependencies",
          "timestamp": "2026-02-14T01:54:51Z",
          "tree_id": "208c896728a1d7584d41e7c3f4aa32307ea2bc9f",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/8e6db5d9ca91c0a391525183c04659bf3047b64b"
        },
        "date": 1771034314412,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.25281307457982505,
            "unit": "iter/sec",
            "range": "stddev: 0.1420672326383001",
            "extra": "mean: 3.9554916281999994 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5036425052239455,
            "unit": "iter/sec",
            "range": "stddev: 0.021194221948557575",
            "extra": "mean: 1.985535354199996 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.34937655721752114,
            "unit": "iter/sec",
            "range": "stddev: 0.240427319011498",
            "extra": "mean: 2.8622412675999955 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6000078679991726,
            "unit": "iter/sec",
            "range": "stddev: 0.23265974742625",
            "extra": "mean: 1.6666448114000048 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.22342463210575633,
            "unit": "iter/sec",
            "range": "stddev: 0.13575588557297205",
            "extra": "mean: 4.475782238400006 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2509611022323113,
            "unit": "iter/sec",
            "range": "stddev: 0.18508058822098764",
            "extra": "mean: 3.9846812558000066 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.30048757101252965,
            "unit": "iter/sec",
            "range": "stddev: 0.16639164693566114",
            "extra": "mean: 3.3279246680000028 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.3096535076920193,
            "unit": "iter/sec",
            "range": "stddev: 0.21466562711531978",
            "extra": "mean: 3.229416025200004 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f3245ab56b8722dd854dc33d59109c3d9f881ea7",
          "message": "Merge pull request #1515 from procrastinate-org/renovate/all\n\nchore(deps): update all dependencies",
          "timestamp": "2026-02-21T00:57:15Z",
          "tree_id": "8091ebb0b60a359bc517fbd07e16d961633e787d",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/f3245ab56b8722dd854dc33d59109c3d9f881ea7"
        },
        "date": 1771635642215,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2850825658156906,
            "unit": "iter/sec",
            "range": "stddev: 0.15985904913808574",
            "extra": "mean: 3.507755716799997 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.4988605526117795,
            "unit": "iter/sec",
            "range": "stddev: 0.1615978404923661",
            "extra": "mean: 2.0045682 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3850761610920913,
            "unit": "iter/sec",
            "range": "stddev: 0.29614639892634953",
            "extra": "mean: 2.596888878199991 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5747776797726258,
            "unit": "iter/sec",
            "range": "stddev: 0.2995996870553169",
            "extra": "mean: 1.739803119000004 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.24836266893121697,
            "unit": "iter/sec",
            "range": "stddev: 0.09760288520138202",
            "extra": "mean: 4.026370002800002 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.25765110129977364,
            "unit": "iter/sec",
            "range": "stddev: 0.10353528144976432",
            "extra": "mean: 3.881217642599995 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3480522782510415,
            "unit": "iter/sec",
            "range": "stddev: 0.1262704912835563",
            "extra": "mean: 2.8731316026000115 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.32335069058262117,
            "unit": "iter/sec",
            "range": "stddev: 0.2633916702878396",
            "extra": "mean: 3.0926174865999996 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b8d73d627cf6878d515c20090ed556048dd72bec",
          "message": "Merge pull request #1516 from procrastinate-org/renovate/all\n\nchore(deps): update all dependencies",
          "timestamp": "2026-02-21T01:05:17Z",
          "tree_id": "8091ebb0b60a359bc517fbd07e16d961633e787d",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/b8d73d627cf6878d515c20090ed556048dd72bec"
        },
        "date": 1771636159169,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.22815984267145684,
            "unit": "iter/sec",
            "range": "stddev: 0.14365406752728066",
            "extra": "mean: 4.382892222800001 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.4462360117842921,
            "unit": "iter/sec",
            "range": "stddev: 0.09161648186148286",
            "extra": "mean: 2.2409666042000085 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.32612951372916804,
            "unit": "iter/sec",
            "range": "stddev: 0.16248583996676333",
            "extra": "mean: 3.0662664919999942 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.532832451618427,
            "unit": "iter/sec",
            "range": "stddev: 0.2759568237528035",
            "extra": "mean: 1.8767625675999966 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.21414159331018084,
            "unit": "iter/sec",
            "range": "stddev: 0.15929752435290384",
            "extra": "mean: 4.669807413600006 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.209768370714186,
            "unit": "iter/sec",
            "range": "stddev: 0.14884289639973208",
            "extra": "mean: 4.767162926400005 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.26211962028281577,
            "unit": "iter/sec",
            "range": "stddev: 0.10924706910366778",
            "extra": "mean: 3.8150520702000223 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.26150173460951975,
            "unit": "iter/sec",
            "range": "stddev: 0.3165388323521784",
            "extra": "mean: 3.8240664119999908 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5ab06a6cf6c2e6d878f963b7dfe3515b32aec76d",
          "message": "Merge pull request #1517 from procrastinate-org/renovate/all\n\nchore(deps): update all dependencies",
          "timestamp": "2026-02-21T01:12:09Z",
          "tree_id": "8091ebb0b60a359bc517fbd07e16d961633e787d",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/5ab06a6cf6c2e6d878f963b7dfe3515b32aec76d"
        },
        "date": 1771636558477,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2508444926047406,
            "unit": "iter/sec",
            "range": "stddev: 0.10295004153192899",
            "extra": "mean: 3.986533607400003 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.4486209414332492,
            "unit": "iter/sec",
            "range": "stddev: 0.040926247050375425",
            "extra": "mean: 2.2290533224 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.33748204533928317,
            "unit": "iter/sec",
            "range": "stddev: 0.2691816370207701",
            "extra": "mean: 2.9631205980000006 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5368611499965248,
            "unit": "iter/sec",
            "range": "stddev: 0.28585987549010305",
            "extra": "mean: 1.8626790186000108 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.23218953174155563,
            "unit": "iter/sec",
            "range": "stddev: 0.11758566110289556",
            "extra": "mean: 4.306826377999999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2448523215332374,
            "unit": "iter/sec",
            "range": "stddev: 0.12399699394598708",
            "extra": "mean: 4.084094419600001 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.29007166687545655,
            "unit": "iter/sec",
            "range": "stddev: 0.08246611594815513",
            "extra": "mean: 3.447423909999986 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.2866064871065677,
            "unit": "iter/sec",
            "range": "stddev: 0.1804681032955609",
            "extra": "mean: 3.489104556199993 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "62b71365b12d7f6b0f54eb5c10fd87a4d2e9e581",
          "message": "Merge pull request #1519 from procrastinate-org/renovate/all\n\nchore(deps): update all dependencies",
          "timestamp": "2026-02-28T00:57:48Z",
          "tree_id": "457dc75d38a20397747d5d98b35648c82a0ce73f",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/62b71365b12d7f6b0f54eb5c10fd87a4d2e9e581"
        },
        "date": 1772240465569,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.30100133878183544,
            "unit": "iter/sec",
            "range": "stddev: 0.0842453310697321",
            "extra": "mean: 3.3222443595999946 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5847792543657434,
            "unit": "iter/sec",
            "range": "stddev: 0.02478116568191981",
            "extra": "mean: 1.7100469836000058 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.38047137445967705,
            "unit": "iter/sec",
            "range": "stddev: 0.2929540238879785",
            "extra": "mean: 2.6283186255999964 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6579996147080579,
            "unit": "iter/sec",
            "range": "stddev: 0.2697278068403105",
            "extra": "mean: 1.5197577288000104 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.2674302872658183,
            "unit": "iter/sec",
            "range": "stddev: 0.14907507878477746",
            "extra": "mean: 3.7392922477999946 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.28378389483992655,
            "unit": "iter/sec",
            "range": "stddev: 0.07177845016972029",
            "extra": "mean: 3.5238081448000003 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3712532941120117,
            "unit": "iter/sec",
            "range": "stddev: 0.05382652967801148",
            "extra": "mean: 2.693578793399979 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.33372031924218554,
            "unit": "iter/sec",
            "range": "stddev: 0.14702134966406416",
            "extra": "mean: 2.9965211656000066 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "545e6d98d9ef6d8ca09b68bc6ed6b6c3e37187ed",
          "message": "Merge pull request #1520 from procrastinate-org/renovate/major-all\n\nchore(deps): update all dependencies (major)",
          "timestamp": "2026-02-28T01:57:27+01:00",
          "tree_id": "d01a0845b7a3b7ae6a69a1020ef409a8de0b2008",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/545e6d98d9ef6d8ca09b68bc6ed6b6c3e37187ed"
        },
        "date": 1772240470554,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2556583115490801,
            "unit": "iter/sec",
            "range": "stddev: 0.12609692519342894",
            "extra": "mean: 3.9114707202000147 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5062320993994645,
            "unit": "iter/sec",
            "range": "stddev: 0.013879488388320036",
            "extra": "mean: 1.9753784898000049 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3506228830067456,
            "unit": "iter/sec",
            "range": "stddev: 0.24243281673338468",
            "extra": "mean: 2.8520671310000067 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6009144564527498,
            "unit": "iter/sec",
            "range": "stddev: 0.24736560146170677",
            "extra": "mean: 1.6641303753999979 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.22418551745562065,
            "unit": "iter/sec",
            "range": "stddev: 0.12601187755297413",
            "extra": "mean: 4.460591439399996 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2536042456406549,
            "unit": "iter/sec",
            "range": "stddev: 0.1566508550080561",
            "extra": "mean: 3.943151651400001 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3036122674661996,
            "unit": "iter/sec",
            "range": "stddev: 0.1703984644554968",
            "extra": "mean: 3.293674555200005 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.31499442111396364,
            "unit": "iter/sec",
            "range": "stddev: 0.18734965767216663",
            "extra": "mean: 3.1746594001999937 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1ca51787d92d82eb8d35d9a202a5742025ddd27d",
          "message": "Merge pull request #1521 from procrastinate-org/renovate/all\n\nchore(deps): update all dependencies",
          "timestamp": "2026-02-28T02:08:09+01:00",
          "tree_id": "457dc75d38a20397747d5d98b35648c82a0ce73f",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/1ca51787d92d82eb8d35d9a202a5742025ddd27d"
        },
        "date": 1772241109849,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2611012078472053,
            "unit": "iter/sec",
            "range": "stddev: 0.07600842065881411",
            "extra": "mean: 3.8299324934000056 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.514849851861274,
            "unit": "iter/sec",
            "range": "stddev: 0.00845122903631718",
            "extra": "mean: 1.9423138539999996 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3540393686975804,
            "unit": "iter/sec",
            "range": "stddev: 0.22896374086423854",
            "extra": "mean: 2.824544636599998 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.633178387621143,
            "unit": "iter/sec",
            "range": "stddev: 0.2174728920882178",
            "extra": "mean: 1.579333754199996 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.2423351779661873,
            "unit": "iter/sec",
            "range": "stddev: 0.06486157723284929",
            "extra": "mean: 4.126516044399994 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.26027157480700297,
            "unit": "iter/sec",
            "range": "stddev: 0.0695728623000029",
            "extra": "mean: 3.8421406591999983 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3109296284960041,
            "unit": "iter/sec",
            "range": "stddev: 0.16938398035081403",
            "extra": "mean: 3.2161618203999867 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.2926765793395658,
            "unit": "iter/sec",
            "range": "stddev: 0.052459119143138264",
            "extra": "mean: 3.416740766400005 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "77e72a3cd04176c40c795608948ba258da599caa",
          "message": "Merge pull request #1522 from procrastinate-org/renovate/all\n\nchore(deps): update all dependencies",
          "timestamp": "2026-02-28T01:14:41Z",
          "tree_id": "457dc75d38a20397747d5d98b35648c82a0ce73f",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/77e72a3cd04176c40c795608948ba258da599caa"
        },
        "date": 1772241501707,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.256465799182081,
            "unit": "iter/sec",
            "range": "stddev: 0.14009777567032144",
            "extra": "mean: 3.899155377400001 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5063528063128682,
            "unit": "iter/sec",
            "range": "stddev: 0.027856422172316844",
            "extra": "mean: 1.9749075891999979 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3546214187616811,
            "unit": "iter/sec",
            "range": "stddev: 0.2518003546878211",
            "extra": "mean: 2.8199086324000007 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6115170079916166,
            "unit": "iter/sec",
            "range": "stddev: 0.22988610394248904",
            "extra": "mean: 1.6352774934000025 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.22641312051959234,
            "unit": "iter/sec",
            "range": "stddev: 0.1260142760598758",
            "extra": "mean: 4.416705170200004 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.25639251343035463,
            "unit": "iter/sec",
            "range": "stddev: 0.11599651656211335",
            "extra": "mean: 3.9002698894000103 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.30227935252330457,
            "unit": "iter/sec",
            "range": "stddev: 0.15875855152063856",
            "extra": "mean: 3.308198167200004 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.32509929204521776,
            "unit": "iter/sec",
            "range": "stddev: 0.02937784712383471",
            "extra": "mean: 3.075983321000007 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7452539af05dfee9b31302d694644b26eacb2efc",
          "message": "Merge pull request #1524 from procrastinate-org/renovate/pypi-django-vulnerability\n\nchore(deps): update dependency django to v6.0.3 [security]",
          "timestamp": "2026-03-04T22:42:12Z",
          "tree_id": "3a310e0fd9f605821d7ca3cc3051773b02d60c26",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/7452539af05dfee9b31302d694644b26eacb2efc"
        },
        "date": 1772664358459,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.25044209451016336,
            "unit": "iter/sec",
            "range": "stddev: 0.0786363765885277",
            "extra": "mean: 3.992938974400002 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.49064280066830684,
            "unit": "iter/sec",
            "range": "stddev: 0.022220047404286764",
            "extra": "mean: 2.038142613400004 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3431046063525811,
            "unit": "iter/sec",
            "range": "stddev: 0.2490948160324365",
            "extra": "mean: 2.9145630267999962 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5886111817723131,
            "unit": "iter/sec",
            "range": "stddev: 0.23037919994696063",
            "extra": "mean: 1.698914378400002 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.2192895834735108,
            "unit": "iter/sec",
            "range": "stddev: 0.07099194743527024",
            "extra": "mean: 4.560180124199997 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2470491385614337,
            "unit": "iter/sec",
            "range": "stddev: 0.18420942856487976",
            "extra": "mean: 4.0477777247999995 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.30098369623772936,
            "unit": "iter/sec",
            "range": "stddev: 0.1176103464886555",
            "extra": "mean: 3.322439097199998 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.30625249783403635,
            "unit": "iter/sec",
            "range": "stddev: 0.22330003184634226",
            "extra": "mean: 3.2652794902000037 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4c9bdf3e91862e7be580f6cdcb52cd26d9a94092",
          "message": "Merge pull request #1525 from procrastinate-org/renovate/all\n\nchore(deps): update all dependencies",
          "timestamp": "2026-03-07T01:08:07Z",
          "tree_id": "3141fa0b7b2299bba9910cd3041e1b0457aa0209",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/4c9bdf3e91862e7be580f6cdcb52cd26d9a94092"
        },
        "date": 1772845903516,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.25629760241576094,
            "unit": "iter/sec",
            "range": "stddev: 0.08301781991353911",
            "extra": "mean: 3.901714220400001 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.4842917956911066,
            "unit": "iter/sec",
            "range": "stddev: 0.040346905438884924",
            "extra": "mean: 2.0648708255999964 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3502569183356831,
            "unit": "iter/sec",
            "range": "stddev: 0.22932057964652292",
            "extra": "mean: 2.8550471030000013 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6118468002381781,
            "unit": "iter/sec",
            "range": "stddev: 0.2251739863568368",
            "extra": "mean: 1.634396060600011 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.24322477149327107,
            "unit": "iter/sec",
            "range": "stddev: 0.04038928117427697",
            "extra": "mean: 4.111423330200006 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2592412186570923,
            "unit": "iter/sec",
            "range": "stddev: 0.04625179607895836",
            "extra": "mean: 3.8574112757999957 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3105675951798588,
            "unit": "iter/sec",
            "range": "stddev: 0.19431662392723004",
            "extra": "mean: 3.2199109486 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.3075405923918131,
            "unit": "iter/sec",
            "range": "stddev: 0.07141366890442212",
            "extra": "mean: 3.251603283399999 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "addddf2376679e526f054c8403acc904e3e742c2",
          "message": "Merge pull request #1526 from procrastinate-org/renovate/all\n\nchore(deps): update all dependencies",
          "timestamp": "2026-03-07T01:14:39Z",
          "tree_id": "3141fa0b7b2299bba9910cd3041e1b0457aa0209",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/addddf2376679e526f054c8403acc904e3e742c2"
        },
        "date": 1772846300597,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2545201182375512,
            "unit": "iter/sec",
            "range": "stddev: 0.13254330992386654",
            "extra": "mean: 3.9289624997999963 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5034546420668505,
            "unit": "iter/sec",
            "range": "stddev: 0.018246463585367356",
            "extra": "mean: 1.9862762529999998 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3492355908198887,
            "unit": "iter/sec",
            "range": "stddev: 0.23176144259111184",
            "extra": "mean: 2.8633965904000034 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.604854718206278,
            "unit": "iter/sec",
            "range": "stddev: 0.23515354399119626",
            "extra": "mean: 1.6532895749999965 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.22332264014448464,
            "unit": "iter/sec",
            "range": "stddev: 0.10110148939007425",
            "extra": "mean: 4.477826338400007 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2551925325961665,
            "unit": "iter/sec",
            "range": "stddev: 0.18273597260822827",
            "extra": "mean: 3.9186099601999955 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3027835785467876,
            "unit": "iter/sec",
            "range": "stddev: 0.18733526119564795",
            "extra": "mean: 3.3026890190000016 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.31665995536185076,
            "unit": "iter/sec",
            "range": "stddev: 0.17463588305039104",
            "extra": "mean: 3.1579616654000007 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kai.schlamp@gmail.com",
            "name": "Kai Schlamp",
            "username": "medihack"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3daa7798f1262219dd121cd2190c9785e99b8dcf",
          "message": "Merge pull request #1528 from fcortes/add-return-type-to-periodic-annotation\n\nAdd missing type information to periodic decorator and testing connector",
          "timestamp": "2026-03-13T09:50:56+01:00",
          "tree_id": "8d4eeba2d9ebdafa497beedf4d127d5d7c0a26a6",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/3daa7798f1262219dd121cd2190c9785e99b8dcf"
        },
        "date": 1773392086509,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.24977509161731382,
            "unit": "iter/sec",
            "range": "stddev: 0.14699262926958676",
            "extra": "mean: 4.003601774399999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.44303539235361905,
            "unit": "iter/sec",
            "range": "stddev: 0.021654695374958042",
            "extra": "mean: 2.257156013400001 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3409413815758216,
            "unit": "iter/sec",
            "range": "stddev: 0.23992847802180753",
            "extra": "mean: 2.9330555163999974 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6037228035890237,
            "unit": "iter/sec",
            "range": "stddev: 0.08223767825469436",
            "extra": "mean: 1.6563893131999976 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.23048566508168367,
            "unit": "iter/sec",
            "range": "stddev: 0.06716960756873352",
            "extra": "mean: 4.338664617799992 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.23743954142964804,
            "unit": "iter/sec",
            "range": "stddev: 0.07876279183695947",
            "extra": "mean: 4.211598430399993 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.28477748073727255,
            "unit": "iter/sec",
            "range": "stddev: 0.07024163675147045",
            "extra": "mean: 3.511513611999999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.30462694172757726,
            "unit": "iter/sec",
            "range": "stddev: 0.14607580913057835",
            "extra": "mean: 3.282703737000003 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "757aa5deefacbb3b2243eb8d3b28efc96397bfe7",
          "message": "Merge pull request #1529 from procrastinate-org/renovate/all\n\nchore(deps): update all dependencies",
          "timestamp": "2026-03-14T01:18:08Z",
          "tree_id": "ee3993c57923c2f525b59a79e41b29135e801f1d",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/757aa5deefacbb3b2243eb8d3b28efc96397bfe7"
        },
        "date": 1773451314532,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2536649729640749,
            "unit": "iter/sec",
            "range": "stddev: 0.09858003087423113",
            "extra": "mean: 3.942207662000004 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5015654980192074,
            "unit": "iter/sec",
            "range": "stddev: 0.016022252589335845",
            "extra": "mean: 1.9937575529999976 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.34416845377283484,
            "unit": "iter/sec",
            "range": "stddev: 0.26026436967803535",
            "extra": "mean: 2.9055539200000027 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5940365695045051,
            "unit": "iter/sec",
            "range": "stddev: 0.24765863700506913",
            "extra": "mean: 1.6833980453999913 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.22814056870737684,
            "unit": "iter/sec",
            "range": "stddev: 0.0955429127845862",
            "extra": "mean: 4.383262502000003 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.24968389232727164,
            "unit": "iter/sec",
            "range": "stddev: 0.17606215041917989",
            "extra": "mean: 4.005064125999991 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.29397222200948814,
            "unit": "iter/sec",
            "range": "stddev: 0.20671668635151302",
            "extra": "mean: 3.401681945199994 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.3114414278716638,
            "unit": "iter/sec",
            "range": "stddev: 0.19047571786249554",
            "extra": "mean: 3.2108766223999963 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b75bd5b1d62218c5675545a46807adc7122d023f",
          "message": "Merge pull request #1530 from procrastinate-org/renovate/all\n\nchore(deps): update all dependencies",
          "timestamp": "2026-03-14T01:26:22Z",
          "tree_id": "ee3993c57923c2f525b59a79e41b29135e801f1d",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/b75bd5b1d62218c5675545a46807adc7122d023f"
        },
        "date": 1773451804387,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2543949217325908,
            "unit": "iter/sec",
            "range": "stddev: 0.07037580413352981",
            "extra": "mean: 3.930896077599999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.505793195992622,
            "unit": "iter/sec",
            "range": "stddev: 0.01770236531919217",
            "extra": "mean: 1.9770926298000007 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.34666859260021066,
            "unit": "iter/sec",
            "range": "stddev: 0.25806941227916425",
            "extra": "mean: 2.8845993590000005 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5972594513084182,
            "unit": "iter/sec",
            "range": "stddev: 0.2409732959213759",
            "extra": "mean: 1.6743142327999947 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.2212258500381465,
            "unit": "iter/sec",
            "range": "stddev: 0.11712161003676788",
            "extra": "mean: 4.5202674092 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2543116112772678,
            "unit": "iter/sec",
            "range": "stddev: 0.07589265048186085",
            "extra": "mean: 3.9321838077999987 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3062141499937002,
            "unit": "iter/sec",
            "range": "stddev: 0.13310095773919173",
            "extra": "mean: 3.265688408 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.30697832839068695,
            "unit": "iter/sec",
            "range": "stddev: 0.16110669604251485",
            "extra": "mean: 3.257558946400002 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kai.schlamp@gmail.com",
            "name": "Kai Schlamp",
            "username": "medihack"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a725b7aaacdc19346dcdbb561b6214025853c5bb",
          "message": "Merge pull request #1527 from nithinjp1997/main\n\nFix schema.sql to bypass privilage issues on initial schema migration",
          "timestamp": "2026-03-28T15:41:22+01:00",
          "tree_id": "5a94a1691ec51515c119dd6aedbf56893ae42288",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/a725b7aaacdc19346dcdbb561b6214025853c5bb"
        },
        "date": 1774709110793,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.25113459136442723,
            "unit": "iter/sec",
            "range": "stddev: 0.13644314689970674",
            "extra": "mean: 3.9819285530000004 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.48770103060744674,
            "unit": "iter/sec",
            "range": "stddev: 0.014642553212866219",
            "extra": "mean: 2.0504365118000036 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.34996947146656526,
            "unit": "iter/sec",
            "range": "stddev: 0.22725873572931257",
            "extra": "mean: 2.8573920913999955 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5943558073684337,
            "unit": "iter/sec",
            "range": "stddev: 0.22341707960924642",
            "extra": "mean: 1.6824938658000064 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.22190410434457145,
            "unit": "iter/sec",
            "range": "stddev: 0.08699490262348704",
            "extra": "mean: 4.506451122000004 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2566811694843744,
            "unit": "iter/sec",
            "range": "stddev: 0.08084723831768147",
            "extra": "mean: 3.8958837612000026 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.29617227956430914,
            "unit": "iter/sec",
            "range": "stddev: 0.15398767315939343",
            "extra": "mean: 3.376413219599999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.29998864649168877,
            "unit": "iter/sec",
            "range": "stddev: 0.2550392464637125",
            "extra": "mean: 3.3334594882000146 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a079ddfa39017f5079476ba34924e91b5699de3f",
          "message": "Merge pull request #1508 from psontag/psontag-external-connections",
          "timestamp": "2026-04-06T23:51:36+02:00",
          "tree_id": "572d4521bafbfcf5754252bb4cb1613e98e2cb1e",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/a079ddfa39017f5079476ba34924e91b5699de3f"
        },
        "date": 1775512530660,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.24145723469417293,
            "unit": "iter/sec",
            "range": "stddev: 0.18547229971801385",
            "extra": "mean: 4.141520138199996 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.45362002149416886,
            "unit": "iter/sec",
            "range": "stddev: 0.014961810664631823",
            "extra": "mean: 2.204488233800004 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.32819504829372215,
            "unit": "iter/sec",
            "range": "stddev: 0.25582191964732304",
            "extra": "mean: 3.0469685792000063 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5211775114156535,
            "unit": "iter/sec",
            "range": "stddev: 0.29115145508706725",
            "extra": "mean: 1.91873205980001 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.21911411376047615,
            "unit": "iter/sec",
            "range": "stddev: 0.23793820880356542",
            "extra": "mean: 4.563831981599992 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.22673587027250613,
            "unit": "iter/sec",
            "range": "stddev: 0.1966264367631121",
            "extra": "mean: 4.4104181609999955 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.2886596793504553,
            "unit": "iter/sec",
            "range": "stddev: 0.2977398974217322",
            "extra": "mean: 3.464287087999992 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.28299731617848134,
            "unit": "iter/sec",
            "range": "stddev: 0.09206168558441566",
            "extra": "mean: 3.533602415400003 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "49ef824b636bd93e91af711199f14dda58feebb8",
          "message": "Merge pull request #1536 from aolieman/fix/remove-generic-unknown",
          "timestamp": "2026-04-08T08:20:35+02:00",
          "tree_id": "48b3e5f5ca7361c94bff7ab5453ac75c7929ed83",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/49ef824b636bd93e91af711199f14dda58feebb8"
        },
        "date": 1775629454193,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2507375693456389,
            "unit": "iter/sec",
            "range": "stddev: 0.2094368948295366",
            "extra": "mean: 3.9882336046000004 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.4875137630814858,
            "unit": "iter/sec",
            "range": "stddev: 0.016098833127561763",
            "extra": "mean: 2.051224141199998 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.35012074835875034,
            "unit": "iter/sec",
            "range": "stddev: 0.26663851966841157",
            "extra": "mean: 2.856157496200004 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6046606358035752,
            "unit": "iter/sec",
            "range": "stddev: 0.20088729649322498",
            "extra": "mean: 1.6538202436000007 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.23508298290503546,
            "unit": "iter/sec",
            "range": "stddev: 0.08177102019611308",
            "extra": "mean: 4.253817046400002 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.25756772345230183,
            "unit": "iter/sec",
            "range": "stddev: 0.054220916167344375",
            "extra": "mean: 3.8824740405999933 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3161159260819797,
            "unit": "iter/sec",
            "range": "stddev: 0.10767299504130583",
            "extra": "mean: 3.163396455200001 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.3177025703500194,
            "unit": "iter/sec",
            "range": "stddev: 0.10183232693385837",
            "extra": "mean: 3.147598078599992 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "689a9c815fe06eea717248bf4f8c3a6d6347b92d",
          "message": "Merge pull request #1538 from procrastinate-org/renovate/pypi-django-vulnerability\n\nUpdate dependency django to v6.0.4 [SECURITY]",
          "timestamp": "2026-04-08T15:49:20Z",
          "tree_id": "cff0227450620de4031fd5dfb61e7a463a6f0d8a",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/689a9c815fe06eea717248bf4f8c3a6d6347b92d"
        },
        "date": 1775663687668,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.25360993324372755,
            "unit": "iter/sec",
            "range": "stddev: 0.12884918570157516",
            "extra": "mean: 3.9430632200000106 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5001487614968007,
            "unit": "iter/sec",
            "range": "stddev: 0.01115772534319087",
            "extra": "mean: 1.9994051310000032 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3378996467151872,
            "unit": "iter/sec",
            "range": "stddev: 0.23139053125109782",
            "extra": "mean: 2.959458554400004 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6143282884401822,
            "unit": "iter/sec",
            "range": "stddev: 0.2144335923930663",
            "extra": "mean: 1.6277941596000118 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.22574332994167148,
            "unit": "iter/sec",
            "range": "stddev: 0.16151609503515105",
            "extra": "mean: 4.429809732399997 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.25360628460049894,
            "unit": "iter/sec",
            "range": "stddev: 0.10860211520872938",
            "extra": "mean: 3.943119949000004 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3023131730355265,
            "unit": "iter/sec",
            "range": "stddev: 0.20355182767696134",
            "extra": "mean: 3.307828071000017 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.3170878332350603,
            "unit": "iter/sec",
            "range": "stddev: 0.16218804806339918",
            "extra": "mean: 3.1537003163999997 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b20be02377a1d1fefe0f356f5564c900ed03ecb9",
          "message": "Merge pull request #1539 from procrastinate-org/dependabot/uv/pytest-9.0.3",
          "timestamp": "2026-04-14T09:35:22+02:00",
          "tree_id": "6dd45a1437547787e7304df4d48191c7079f8c57",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/b20be02377a1d1fefe0f356f5564c900ed03ecb9"
        },
        "date": 1776152354791,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.24070259656816873,
            "unit": "iter/sec",
            "range": "stddev: 0.11185632999550847",
            "extra": "mean: 4.154504414400003 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.4740361016558406,
            "unit": "iter/sec",
            "range": "stddev: 0.022372894870330683",
            "extra": "mean: 2.1095439704 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.32361954059487036,
            "unit": "iter/sec",
            "range": "stddev: 0.2521383416191287",
            "extra": "mean: 3.090048265199999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5577831362615409,
            "unit": "iter/sec",
            "range": "stddev: 0.28340886697046913",
            "extra": "mean: 1.792811462000003 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.23088467361043,
            "unit": "iter/sec",
            "range": "stddev: 0.049806152299184905",
            "extra": "mean: 4.331166657200003 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.23384967142010632,
            "unit": "iter/sec",
            "range": "stddev: 0.2948004895534042",
            "extra": "mean: 4.276251465000007 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3052410755652107,
            "unit": "iter/sec",
            "range": "stddev: 0.0881971727398209",
            "extra": "mean: 3.2760990576000095 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.28326867588893,
            "unit": "iter/sec",
            "range": "stddev: 0.15922111376897752",
            "extra": "mean: 3.530217369999997 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "76bd8419936936c27e622ebf343d1c18d7ab6cdf",
          "message": "Merge pull request #1541 from procrastinate-org/renovate/major-all\n\nUpdate astral-sh/setup-uv action to v8",
          "timestamp": "2026-04-25T02:08:02Z",
          "tree_id": "a247fb1469ae5e6a9f14d3927d22096fd16c0765",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/76bd8419936936c27e622ebf343d1c18d7ab6cdf"
        },
        "date": 1777083083714,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.29277461945846084,
            "unit": "iter/sec",
            "range": "stddev: 0.10226299365079991",
            "extra": "mean: 3.4155966177999972 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5364660264947687,
            "unit": "iter/sec",
            "range": "stddev: 0.06653947384419057",
            "extra": "mean: 1.8640509382000006 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3824626125713529,
            "unit": "iter/sec",
            "range": "stddev: 0.241943286638862",
            "extra": "mean: 2.6146346521999932 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6364784607695303,
            "unit": "iter/sec",
            "range": "stddev: 0.2632800972477095",
            "extra": "mean: 1.57114507660001 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.27095025125349836,
            "unit": "iter/sec",
            "range": "stddev: 0.02329511688905271",
            "extra": "mean: 3.6907144222 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.26410851174864125,
            "unit": "iter/sec",
            "range": "stddev: 0.07983011685064591",
            "extra": "mean: 3.786322498200002 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3533043628645518,
            "unit": "iter/sec",
            "range": "stddev: 0.11889462516001595",
            "extra": "mean: 2.830420750799999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.3486748791552351,
            "unit": "iter/sec",
            "range": "stddev: 0.08390092891054683",
            "extra": "mean: 2.8680012808000015 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "171687e15806a32c62ac12234c77f9f80a251543",
          "message": "Merge pull request #1545 from procrastinate-org/renovate/pypi-django-vulnerability\n\nUpdate dependency django to v6.0.5 [SECURITY]",
          "timestamp": "2026-05-08T22:28:16Z",
          "tree_id": "fe4f2f6501ec716ea85328f4478afaf9f86083f7",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/171687e15806a32c62ac12234c77f9f80a251543"
        },
        "date": 1778279522944,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.24908809963882353,
            "unit": "iter/sec",
            "range": "stddev: 0.03135749134517336",
            "extra": "mean: 4.0146438206 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.4844157146836525,
            "unit": "iter/sec",
            "range": "stddev: 0.0110443468860967",
            "extra": "mean: 2.064342608399997 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.33330003952576515,
            "unit": "iter/sec",
            "range": "stddev: 0.21961758004440815",
            "extra": "mean: 3.0002996741999994 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5542588498558809,
            "unit": "iter/sec",
            "range": "stddev: 0.260344151777153",
            "extra": "mean: 1.8042111555999896 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.21535203875967796,
            "unit": "iter/sec",
            "range": "stddev: 0.11127613654289067",
            "extra": "mean: 4.643559474800003 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.23919637791477003,
            "unit": "iter/sec",
            "range": "stddev: 0.37274894012845294",
            "extra": "mean: 4.180665312399998 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.30184070769605625,
            "unit": "iter/sec",
            "range": "stddev: 0.03969924461860399",
            "extra": "mean: 3.313005749400003 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.29702558007879404,
            "unit": "iter/sec",
            "range": "stddev: 0.1393912343705372",
            "extra": "mean: 3.3667133980000075 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cceb33e8084cd0494d1c599e720e571a89b4da2e",
          "message": "Merge pull request #1542 from procrastinate-org/renovate/major-all\n\nUpdate ghcr.io/devcontainers/features/node Docker tag to v2",
          "timestamp": "2026-05-08T22:34:44Z",
          "tree_id": "ca61eb2cd6bd008c5cb4eda6871df0140cd55c8c",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/cceb33e8084cd0494d1c599e720e571a89b4da2e"
        },
        "date": 1778279890081,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.29001924040192334,
            "unit": "iter/sec",
            "range": "stddev: 0.08835982002629954",
            "extra": "mean: 3.4480470971999977 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5391688224287858,
            "unit": "iter/sec",
            "range": "stddev: 0.036475131040927485",
            "extra": "mean: 1.8547066491999942 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.37808834797565444,
            "unit": "iter/sec",
            "range": "stddev: 0.26977229176159057",
            "extra": "mean: 2.644884470400001 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6295023933515445,
            "unit": "iter/sec",
            "range": "stddev: 0.23780480909647833",
            "extra": "mean: 1.5885563113999979 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.2707700714994726,
            "unit": "iter/sec",
            "range": "stddev: 0.03129236978359817",
            "extra": "mean: 3.693170350999992 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.26112588664203307,
            "unit": "iter/sec",
            "range": "stddev: 0.09322071732022891",
            "extra": "mean: 3.8295705295999993 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3569254326502612,
            "unit": "iter/sec",
            "range": "stddev: 0.09324676662502532",
            "extra": "mean: 2.8017056464000007 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.33600113117549435,
            "unit": "iter/sec",
            "range": "stddev: 0.05715377092973225",
            "extra": "mean: 2.9761804566000025 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "79ffbb76d96c9c7a0089c550e41530ab1f73f9f5",
          "message": "Merge pull request #1549 from procrastinate-org/dependabot/uv/idna-3.15\n\nBump idna from 3.11 to 3.15",
          "timestamp": "2026-06-02T10:21:09+02:00",
          "tree_id": "bfaf72e0fa5bd9693a9bfeb508f99554d519b25e",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/79ffbb76d96c9c7a0089c550e41530ab1f73f9f5"
        },
        "date": 1780388687613,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.25830035022803993,
            "unit": "iter/sec",
            "range": "stddev: 0.10472178835643868",
            "extra": "mean: 3.871462036799997 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5051939412962368,
            "unit": "iter/sec",
            "range": "stddev: 0.019315769315012884",
            "extra": "mean: 1.9794378322000057 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.34968150866919123,
            "unit": "iter/sec",
            "range": "stddev: 0.2310280038126561",
            "extra": "mean: 2.8597451543999965 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6026651535489982,
            "unit": "iter/sec",
            "range": "stddev: 0.23589689655699853",
            "extra": "mean: 1.6592962013999994 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.2435387876076515,
            "unit": "iter/sec",
            "range": "stddev: 0.06063031533918315",
            "extra": "mean: 4.106122108199992 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.26043416907717876,
            "unit": "iter/sec",
            "range": "stddev: 0.062317238627955164",
            "extra": "mean: 3.8397419337999907 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.314451662837355,
            "unit": "iter/sec",
            "range": "stddev: 0.20278729697485812",
            "extra": "mean: 3.1801390107999965 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.2979381714822621,
            "unit": "iter/sec",
            "range": "stddev: 0.08019422524810789",
            "extra": "mean: 3.3564010781999967 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kai.schlamp@gmail.com",
            "name": "Kai Schlamp",
            "username": "medihack"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "518d5a884275be8c5337f49544550a011e871b12",
          "message": "Merge pull request #1554 from procrastinate-org/devcontainer-add-github-cli\n\nAdd GitHub CLI feature to devcontainer",
          "timestamp": "2026-06-02T18:37:13+02:00",
          "tree_id": "df05d28bd4f927a5dfc5445e80402d34ee5d0b0f",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/518d5a884275be8c5337f49544550a011e871b12"
        },
        "date": 1780418469553,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.23757038102480296,
            "unit": "iter/sec",
            "range": "stddev: 0.1681361228683395",
            "extra": "mean: 4.209278933199999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.47339853309373237,
            "unit": "iter/sec",
            "range": "stddev: 0.020886421482199807",
            "extra": "mean: 2.1123850837999982 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.32951923626504126,
            "unit": "iter/sec",
            "range": "stddev: 0.2526581740908038",
            "extra": "mean: 3.0347241980000006 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5446110202990605,
            "unit": "iter/sec",
            "range": "stddev: 0.2876489298484297",
            "extra": "mean: 1.8361729064000087 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.22032737420539666,
            "unit": "iter/sec",
            "range": "stddev: 0.18677752915846632",
            "extra": "mean: 4.538700665800002 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2403686148317463,
            "unit": "iter/sec",
            "range": "stddev: 0.12625927508024934",
            "extra": "mean: 4.160276917600004 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.2956848854157004,
            "unit": "iter/sec",
            "range": "stddev: 0.28058290391300916",
            "extra": "mean: 3.381978752799995 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.27607474177579794,
            "unit": "iter/sec",
            "range": "stddev: 0.07853681762662669",
            "extra": "mean: 3.6222074992000044 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kai.schlamp@gmail.com",
            "name": "Kai Schlamp",
            "username": "medihack"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "55c19e52581c1b1859cec3adc032b385a51ef327",
          "message": "Merge pull request #1556 from procrastinate-org/middleware-feature\n\nAdd task middleware",
          "timestamp": "2026-06-10T20:28:39+02:00",
          "tree_id": "fe1e3b29cd2b3cc1e62603f897c8f9bdcd82eda1",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/55c19e52581c1b1859cec3adc032b385a51ef327"
        },
        "date": 1781116322287,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2941346737537977,
            "unit": "iter/sec",
            "range": "stddev: 0.1023529650939129",
            "extra": "mean: 3.399803182799997 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.544511044615203,
            "unit": "iter/sec",
            "range": "stddev: 0.018704356626627047",
            "extra": "mean: 1.8365100393999967 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3821798806484518,
            "unit": "iter/sec",
            "range": "stddev: 0.3030775758283231",
            "extra": "mean: 2.6165689264000007 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5955517198636768,
            "unit": "iter/sec",
            "range": "stddev: 0.29160831962376105",
            "extra": "mean: 1.679115292 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.256695225364128,
            "unit": "iter/sec",
            "range": "stddev: 0.28932448446836634",
            "extra": "mean: 3.8956704339999986 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.28794584947851726,
            "unit": "iter/sec",
            "range": "stddev: 0.10386740907467056",
            "extra": "mean: 3.472875201400001 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.35204103436709644,
            "unit": "iter/sec",
            "range": "stddev: 0.11281151088007928",
            "extra": "mean: 2.8405779508000024 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.3663780767814272,
            "unit": "iter/sec",
            "range": "stddev: 0.08746013343836265",
            "extra": "mean: 2.729420954400001 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kai.schlamp@gmail.com",
            "name": "Kai Schlamp",
            "username": "medihack"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "896abfdb3085997fcf42ca868ff1c517291c29fb",
          "message": "Merge pull request #1562 from procrastinate-org/fix-task-decorator-docs\n\nFix App.task / Blueprint.task not rendering in the API reference",
          "timestamp": "2026-06-11T00:08:58+02:00",
          "tree_id": "7f33f5323adc4f6243acd6321122f2fa363fdf2b",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/896abfdb3085997fcf42ca868ff1c517291c29fb"
        },
        "date": 1781129571964,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.24528206137283703,
            "unit": "iter/sec",
            "range": "stddev: 0.036893909194761036",
            "extra": "mean: 4.0769389918000005 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.4742563200730341,
            "unit": "iter/sec",
            "range": "stddev: 0.014756575875524685",
            "extra": "mean: 2.1085644148000027 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.33132977540027136,
            "unit": "iter/sec",
            "range": "stddev: 0.2138157971824241",
            "extra": "mean: 3.018141061400004 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5329141380700422,
            "unit": "iter/sec",
            "range": "stddev: 0.2774228776834975",
            "extra": "mean: 1.8764748925999926 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.218938792701192,
            "unit": "iter/sec",
            "range": "stddev: 0.20981586872566058",
            "extra": "mean: 4.567486591400007 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.23537557321325162,
            "unit": "iter/sec",
            "range": "stddev: 0.2118106906518051",
            "extra": "mean: 4.2485292180000105 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.2939217084396908,
            "unit": "iter/sec",
            "range": "stddev: 0.23011024493929283",
            "extra": "mean: 3.4022665604000055 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.28809535804236847,
            "unit": "iter/sec",
            "range": "stddev: 0.05894055275994913",
            "extra": "mean: 3.471072935000001 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5947a8d3aef1b838ecd6d67107377cac48507ba2",
          "message": "Merge pull request #1532 from procrastinate-org/renovate/all\n\nUpdate all dependencies",
          "timestamp": "2026-06-13T01:08:26Z",
          "tree_id": "42e81f6f6d953c019f5e900a32838048d902714e",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/5947a8d3aef1b838ecd6d67107377cac48507ba2"
        },
        "date": 1781313117215,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.28305401079431436,
            "unit": "iter/sec",
            "range": "stddev: 0.12052717046387301",
            "extra": "mean: 3.5328946486000006 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5406443273599111,
            "unit": "iter/sec",
            "range": "stddev: 0.014984339301742975",
            "extra": "mean: 1.8496448578000013 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.37574262090977806,
            "unit": "iter/sec",
            "range": "stddev: 0.2734283320573402",
            "extra": "mean: 2.6613962440000023 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6194922175084628,
            "unit": "iter/sec",
            "range": "stddev: 0.2575656989969448",
            "extra": "mean: 1.6142252828000039 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.255685800354505,
            "unit": "iter/sec",
            "range": "stddev: 0.10055368674780231",
            "extra": "mean: 3.9110501975999967 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2863903496729214,
            "unit": "iter/sec",
            "range": "stddev: 0.0899232048811591",
            "extra": "mean: 3.4917377668000085 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.33313860959626895,
            "unit": "iter/sec",
            "range": "stddev: 0.18565262089911613",
            "extra": "mean: 3.001753537999997 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.3545149483381995,
            "unit": "iter/sec",
            "range": "stddev: 0.11266099533486294",
            "extra": "mean: 2.8207555272000038 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ab23735800d0faeea99c0917ccb832fa818a4842",
          "message": "Update all dependencies (#1565)\n\nUpdate all dependencies",
          "timestamp": "2026-06-13T01:15:33Z",
          "tree_id": "42e81f6f6d953c019f5e900a32838048d902714e",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/ab23735800d0faeea99c0917ccb832fa818a4842"
        },
        "date": 1781313543406,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2867833435193865,
            "unit": "iter/sec",
            "range": "stddev: 0.19319662644299157",
            "extra": "mean: 3.486952860399998 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5411018994231553,
            "unit": "iter/sec",
            "range": "stddev: 0.02865865071797778",
            "extra": "mean: 1.848080742400009 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3755973702554029,
            "unit": "iter/sec",
            "range": "stddev: 0.23280815877449632",
            "extra": "mean: 2.662425456599999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6231474384372183,
            "unit": "iter/sec",
            "range": "stddev: 0.23107108338225557",
            "extra": "mean: 1.6047566568000093 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.2502023845805477,
            "unit": "iter/sec",
            "range": "stddev: 0.2341565994579621",
            "extra": "mean: 3.996764466000002 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.28197074971577946,
            "unit": "iter/sec",
            "range": "stddev: 0.1235391088282662",
            "extra": "mean: 3.5464671459999977 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.321037631553855,
            "unit": "iter/sec",
            "range": "stddev: 0.20371000478011186",
            "extra": "mean: 3.114899630799971 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.3546848475987654,
            "unit": "iter/sec",
            "range": "stddev: 0.12001376544966796",
            "extra": "mean: 2.8194043437999996 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "510a7fd0031bac26d99d4666efe437464a5c7174",
          "message": "Update all dependencies (#1567)\n\nUpdate all dependencies",
          "timestamp": "2026-06-13T01:23:37Z",
          "tree_id": "42e81f6f6d953c019f5e900a32838048d902714e",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/510a7fd0031bac26d99d4666efe437464a5c7174"
        },
        "date": 1781314044572,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.24430690114774234,
            "unit": "iter/sec",
            "range": "stddev: 0.08442355636736235",
            "extra": "mean: 4.093212247799988 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.486018616435695,
            "unit": "iter/sec",
            "range": "stddev: 0.011791150803663457",
            "extra": "mean: 2.0575343540000177 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3332178306142798,
            "unit": "iter/sec",
            "range": "stddev: 0.22816971955556192",
            "extra": "mean: 3.001039884800048 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5659095545374454,
            "unit": "iter/sec",
            "range": "stddev: 0.2803238415836302",
            "extra": "mean: 1.7670668253999793 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.2346889024245619,
            "unit": "iter/sec",
            "range": "stddev: 0.07504340286530126",
            "extra": "mean: 4.26095989060002 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.24276734072216066,
            "unit": "iter/sec",
            "range": "stddev: 0.16739123277049955",
            "extra": "mean: 4.119170218800013 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.28667285442722024,
            "unit": "iter/sec",
            "range": "stddev: 0.10185315399568248",
            "extra": "mean: 3.4882967974000394 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.29785511086102334,
            "unit": "iter/sec",
            "range": "stddev: 0.1851373679607087",
            "extra": "mean: 3.357337052600019 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kai.schlamp@gmail.com",
            "name": "Kai Schlamp",
            "username": "medihack"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6dab3ac5ff6c4e1d7c4ce44d71c5524ec1e7cda0",
          "message": "Merge pull request #1566 from procrastinate-org/renovate-config-fixes\n\nFix Renovate blockers: ignore pre-commit.ci commits and re-pin benchmark action",
          "timestamp": "2026-06-13T03:32:44+02:00",
          "tree_id": "71da3ed35240c960cc82591ae4bb96a9b2782d18",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/6dab3ac5ff6c4e1d7c4ce44d71c5524ec1e7cda0"
        },
        "date": 1781314585362,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.24865649732028763,
            "unit": "iter/sec",
            "range": "stddev: 0.20794806798995172",
            "extra": "mean: 4.0216121869999935 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.4959092511825882,
            "unit": "iter/sec",
            "range": "stddev: 0.008930513882806926",
            "extra": "mean: 2.0164979733999986 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.34452425479266474,
            "unit": "iter/sec",
            "range": "stddev: 0.23733306486607256",
            "extra": "mean: 2.9025532632000077 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5910020264398063,
            "unit": "iter/sec",
            "range": "stddev: 0.26435384303217896",
            "extra": "mean: 1.6920415755999954 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.22809401368242363,
            "unit": "iter/sec",
            "range": "stddev: 0.06391133432525409",
            "extra": "mean: 4.384157145799998 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2513314319553551,
            "unit": "iter/sec",
            "range": "stddev: 0.13494040696492443",
            "extra": "mean: 3.9788099412000064 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.2964405048083698,
            "unit": "iter/sec",
            "range": "stddev: 0.11681083582881714",
            "extra": "mean: 3.3733581739999976 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.31134701923190244,
            "unit": "iter/sec",
            "range": "stddev: 0.11428461790739207",
            "extra": "mean: 3.211850244999982 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kai.schlamp@gmail.com",
            "name": "Kai Schlamp",
            "username": "medihack"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2c3df1a3cd997a10aedc0aef3bba1d897dc6903e",
          "message": "Merge pull request #1564 from procrastinate-org/fix-worker-stop-race\n\nFix worker stop request lost during startup and de-flake shutdown tests",
          "timestamp": "2026-06-13T03:44:17+02:00",
          "tree_id": "ef186c7a69bd07547f8ed9162d0656f1095e1fe6",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/2c3df1a3cd997a10aedc0aef3bba1d897dc6903e"
        },
        "date": 1781315274718,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.25985247874080697,
            "unit": "iter/sec",
            "range": "stddev: 0.055393390601696735",
            "extra": "mean: 3.848337352199985 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5069939328862436,
            "unit": "iter/sec",
            "range": "stddev: 0.006673471383248814",
            "extra": "mean: 1.9724101910000058 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.34090457503915983,
            "unit": "iter/sec",
            "range": "stddev: 0.2704589002115952",
            "extra": "mean: 2.9333721903999956 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5945933844974275,
            "unit": "iter/sec",
            "range": "stddev: 0.2320395591755982",
            "extra": "mean: 1.681821604599986 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.24245188501900844,
            "unit": "iter/sec",
            "range": "stddev: 0.06797052759096181",
            "extra": "mean: 4.124529697599996 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2618876581066125,
            "unit": "iter/sec",
            "range": "stddev: 0.07162547920336333",
            "extra": "mean: 3.818431182400002 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3156570990453237,
            "unit": "iter/sec",
            "range": "stddev: 0.2159687513319405",
            "extra": "mean: 3.167994646799991 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.29896366910859457,
            "unit": "iter/sec",
            "range": "stddev: 0.07104512726334594",
            "extra": "mean: 3.3448880359999977 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kai.schlamp@gmail.com",
            "name": "Kai Schlamp",
            "username": "medihack"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fa929b557737debee1e8ad6f775f238f7b22f779",
          "message": "Merge pull request #1569 from procrastinate-org/fix-renovate-rebase-loop\n\nRemove gitIgnoredAuthors to stop Renovate/pre-commit.ci force-push loop",
          "timestamp": "2026-06-13T17:26:29+02:00",
          "tree_id": "f54464307070de5fb5ffb9b5d25bc483631e213c",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/fa929b557737debee1e8ad6f775f238f7b22f779"
        },
        "date": 1781364596914,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2895668808996546,
            "unit": "iter/sec",
            "range": "stddev: 0.14632609912052066",
            "extra": "mean: 3.4534336139999935 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.536859617305147,
            "unit": "iter/sec",
            "range": "stddev: 0.016283590191645266",
            "extra": "mean: 1.862684336400008 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.38271634399681265,
            "unit": "iter/sec",
            "range": "stddev: 0.25894274584602495",
            "extra": "mean: 2.6129012144 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6171184607785914,
            "unit": "iter/sec",
            "range": "stddev: 0.24380376538521825",
            "extra": "mean: 1.6204344280000043 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.2559689119899821,
            "unit": "iter/sec",
            "range": "stddev: 0.18513409553918891",
            "extra": "mean: 3.9067244229999973 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2891312024790011,
            "unit": "iter/sec",
            "range": "stddev: 0.07453252130622123",
            "extra": "mean: 3.4586374331999936 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3312499412225955,
            "unit": "iter/sec",
            "range": "stddev: 0.17986482277091462",
            "extra": "mean: 3.018868460200008 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.3581919045193801,
            "unit": "iter/sec",
            "range": "stddev: 0.08749038131788944",
            "extra": "mean: 2.791799556000001 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ab45abb66d0767b3b1db59da46e7c44fb8f3bc4c",
          "message": "Merge pull request #1503 from procrastinate-org/renovate/lock-file-maintenance\n\nLock file maintenance",
          "timestamp": "2026-06-13T22:43:00Z",
          "tree_id": "d8a395e4fb72fd57cda9e1f3fd4cd55f5f43f663",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/ab45abb66d0767b3b1db59da46e7c44fb8f3bc4c"
        },
        "date": 1781390809957,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2503012517360303,
            "unit": "iter/sec",
            "range": "stddev: 0.043499761003027604",
            "extra": "mean: 3.9951857733999985 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.4918611257014412,
            "unit": "iter/sec",
            "range": "stddev: 0.0112499409779453",
            "extra": "mean: 2.0330941962000026 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3342770170078355,
            "unit": "iter/sec",
            "range": "stddev: 0.20798254520186266",
            "extra": "mean: 2.991530823599996 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5756055315134831,
            "unit": "iter/sec",
            "range": "stddev: 0.28141301823876935",
            "extra": "mean: 1.7373008862000063 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.23716890091085863,
            "unit": "iter/sec",
            "range": "stddev: 0.057255973106536365",
            "extra": "mean: 4.2164044112 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.24984984290531456,
            "unit": "iter/sec",
            "range": "stddev: 0.19346850534623491",
            "extra": "mean: 4.002403957400003 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.2987119602168567,
            "unit": "iter/sec",
            "range": "stddev: 0.15778346821677883",
            "extra": "mean: 3.3477065976000007 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.29738974992563505,
            "unit": "iter/sec",
            "range": "stddev: 0.15023595596764835",
            "extra": "mean: 3.362590675199999 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0667ca231945b269cfaf8d98d90136dd4d2bd03d",
          "message": "Pin dependencies (#1570)\n\nPin dependencies",
          "timestamp": "2026-06-13T23:01:54Z",
          "tree_id": "c991fe91262f23efa32b79bf2645acfc8f28a2c4",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/0667ca231945b269cfaf8d98d90136dd4d2bd03d"
        },
        "date": 1781391917176,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.28249888035862636,
            "unit": "iter/sec",
            "range": "stddev: 0.16877263339316514",
            "extra": "mean: 3.5398370384000146 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5285756261520723,
            "unit": "iter/sec",
            "range": "stddev: 0.06572629920709064",
            "extra": "mean: 1.8918768677999878 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.37610666806044935,
            "unit": "iter/sec",
            "range": "stddev: 0.26025824650063717",
            "extra": "mean: 2.658820182999989 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6288887741410011,
            "unit": "iter/sec",
            "range": "stddev: 0.24631228792296142",
            "extra": "mean: 1.590106297200009 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.25006828650959734,
            "unit": "iter/sec",
            "range": "stddev: 0.14924709844948836",
            "extra": "mean: 3.9989077141999814 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.28220538316623056,
            "unit": "iter/sec",
            "range": "stddev: 0.1209390567258997",
            "extra": "mean: 3.543518513999993 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.31482416860699347,
            "unit": "iter/sec",
            "range": "stddev: 0.2336230967709649",
            "extra": "mean: 3.176376211599995 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.34503056283278255,
            "unit": "iter/sec",
            "range": "stddev: 0.18100523714190372",
            "extra": "mean: 2.898293970800046 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kai.schlamp@gmail.com",
            "name": "Kai Schlamp",
            "username": "medihack"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "aa5691c530d45502de58265c059750f814e66a70",
          "message": "Merge pull request #1572 from procrastinate-org/chore/pin-setuptools-renovate\n\nStop Renovate from proposing setuptools major updates",
          "timestamp": "2026-06-14T01:31:35+02:00",
          "tree_id": "93544aace9bb003001eb761e2797167ed9011cdc",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/aa5691c530d45502de58265c059750f814e66a70"
        },
        "date": 1781393716705,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2508238770503535,
            "unit": "iter/sec",
            "range": "stddev: 0.48704580578523554",
            "extra": "mean: 3.986861265999997 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.4322038761448449,
            "unit": "iter/sec",
            "range": "stddev: 0.10935293595871462",
            "extra": "mean: 2.3137228867999995 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.34538344949851896,
            "unit": "iter/sec",
            "range": "stddev: 0.25773416258042875",
            "extra": "mean: 2.8953327134000033 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6268383029122234,
            "unit": "iter/sec",
            "range": "stddev: 0.24105367362815727",
            "extra": "mean: 1.5953077458000053 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.23678271267523873,
            "unit": "iter/sec",
            "range": "stddev: 0.06430452522660672",
            "extra": "mean: 4.223281289000004 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2731210418907363,
            "unit": "iter/sec",
            "range": "stddev: 0.12911971303751713",
            "extra": "mean: 3.6613802915999996 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3332794566650498,
            "unit": "iter/sec",
            "range": "stddev: 0.2364729435320514",
            "extra": "mean: 3.0004849683999963 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.3302260330371603,
            "unit": "iter/sec",
            "range": "stddev: 0.05891053963055976",
            "extra": "mean: 3.0282288491999965 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1937caa23ea37ce5ea98633ae6cc436efe7a1e92",
          "message": "Lock file maintenance (#1573)\n\nLock file maintenance",
          "timestamp": "2026-06-13T23:41:30Z",
          "tree_id": "2f50f75f025d03229ec86552fff0a85c4dd801f4",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/1937caa23ea37ce5ea98633ae6cc436efe7a1e92"
        },
        "date": 1781394317233,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.25437003130025965,
            "unit": "iter/sec",
            "range": "stddev: 0.02801150383098545",
            "extra": "mean: 3.931280720799987 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.4708940165839077,
            "unit": "iter/sec",
            "range": "stddev: 0.012712798907469703",
            "extra": "mean: 2.123620102999996 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.33830088198124464,
            "unit": "iter/sec",
            "range": "stddev: 0.23723223937052262",
            "extra": "mean: 2.955948545400008 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5349714364145362,
            "unit": "iter/sec",
            "range": "stddev: 0.2863267983207596",
            "extra": "mean: 1.8692586780000056 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.236236841462822,
            "unit": "iter/sec",
            "range": "stddev: 0.05478076720627982",
            "extra": "mean: 4.233040002600001 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.24517426959279864,
            "unit": "iter/sec",
            "range": "stddev: 0.24049573798607457",
            "extra": "mean: 4.078731433200005 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.292684594914445,
            "unit": "iter/sec",
            "range": "stddev: 0.09758225965931926",
            "extra": "mean: 3.416647194199993 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.2905102633426206,
            "unit": "iter/sec",
            "range": "stddev: 0.1816583579721441",
            "extra": "mean: 3.442219178399989 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kai.schlamp@gmail.com",
            "name": "Kai Schlamp",
            "username": "medihack"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0c55c6a2192740608f7297cfc651076b168e2003",
          "message": "Merge pull request #1511 from EdwardBetts/replace-migra-with-results\n\nReplace deprecated migra with results",
          "timestamp": "2026-06-14T20:46:24+02:00",
          "tree_id": "09f827127e1d95ca48ec2eaaa8b61a9119b5f8ff",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/0c55c6a2192740608f7297cfc651076b168e2003"
        },
        "date": 1781463013405,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2457858916843996,
            "unit": "iter/sec",
            "range": "stddev: 0.1231879631662637",
            "extra": "mean: 4.068581777199995 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.48047959905292204,
            "unit": "iter/sec",
            "range": "stddev: 0.01818326613653048",
            "extra": "mean: 2.0812538179999933 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3316089574254556,
            "unit": "iter/sec",
            "range": "stddev: 0.20798430883324417",
            "extra": "mean: 3.0156000844000004 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6833924506004728,
            "unit": "iter/sec",
            "range": "stddev: 0.0073854993578924034",
            "extra": "mean: 1.4632880406000026 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.2177589186202968,
            "unit": "iter/sec",
            "range": "stddev: 0.07359335988237277",
            "extra": "mean: 4.592234413799997 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.23390744070997183,
            "unit": "iter/sec",
            "range": "stddev: 0.2523128960365519",
            "extra": "mean: 4.275195337799994 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.28749713644946007,
            "unit": "iter/sec",
            "range": "stddev: 0.09771800206226128",
            "extra": "mean: 3.47829551399999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.2895932643384956,
            "unit": "iter/sec",
            "range": "stddev: 0.18692666333980612",
            "extra": "mean: 3.4531189884000013 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kai.schlamp@gmail.com",
            "name": "Kai Schlamp",
            "username": "medihack"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f9d35c5155ee88a89f9fb8de347fc78325f7915b",
          "message": "Merge pull request #1574 from procrastinate-org/deflake-sync-parallel-test\n\nDeflake test_sync_task_runs_in_parallel",
          "timestamp": "2026-06-14T21:16:18+02:00",
          "tree_id": "5c6bc88abbb369e39e9aff940a88aff427b16c86",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/f9d35c5155ee88a89f9fb8de347fc78325f7915b"
        },
        "date": 1781464813849,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.23883600696398694,
            "unit": "iter/sec",
            "range": "stddev: 0.1532207588723055",
            "extra": "mean: 4.186973365999984 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.47072911922518457,
            "unit": "iter/sec",
            "range": "stddev: 0.033180091604621584",
            "extra": "mean: 2.124364011399996 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3265510704322105,
            "unit": "iter/sec",
            "range": "stddev: 0.26409677642362606",
            "extra": "mean: 3.0623081366000067 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5319818735305248,
            "unit": "iter/sec",
            "range": "stddev: 0.29165970690063603",
            "extra": "mean: 1.8797632960000101 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.21485958272064684,
            "unit": "iter/sec",
            "range": "stddev: 0.19955112447691062",
            "extra": "mean: 4.6542024672000135 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.22355280415076426,
            "unit": "iter/sec",
            "range": "stddev: 0.19063625163624404",
            "extra": "mean: 4.473216087799995 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.28023123293861163,
            "unit": "iter/sec",
            "range": "stddev: 0.20734558909963496",
            "extra": "mean: 3.568481605400007 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.29487544289763223,
            "unit": "iter/sec",
            "range": "stddev: 0.14445474926955953",
            "extra": "mean: 3.3912623925999696 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kai.schlamp@gmail.com",
            "name": "Kai Schlamp",
            "username": "medihack"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6ca02dcb6a4a0320e1f330f6d75d07a3f6095862",
          "message": "Merge pull request #1575 from procrastinate-org/cleanup-pyproject-toml\n\nClean up pyproject.toml",
          "timestamp": "2026-06-14T21:30:21+02:00",
          "tree_id": "5d84e9dd67b525cce95f7cb5c82dbd06b6cb0a17",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/6ca02dcb6a4a0320e1f330f6d75d07a3f6095862"
        },
        "date": 1781465962328,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.09163399901162256,
            "unit": "iter/sec",
            "range": "stddev: 2.3430972536774615",
            "extra": "mean: 10.912980015999992 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.11056734365463075,
            "unit": "iter/sec",
            "range": "stddev: 2.353658008892787",
            "extra": "mean: 9.044261776999997 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.15142000580927337,
            "unit": "iter/sec",
            "range": "stddev: 1.9057654204632755",
            "extra": "mean: 6.6041471511999985 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.1912375837045295,
            "unit": "iter/sec",
            "range": "stddev: 4.09729944947127",
            "extra": "mean: 5.229097652399981 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.09683873369922048,
            "unit": "iter/sec",
            "range": "stddev: 4.526746726865149",
            "extra": "mean: 10.326446472400017 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.11067493137371448,
            "unit": "iter/sec",
            "range": "stddev: 3.3227694326460404",
            "extra": "mean: 9.035469799600003 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.17906818110099823,
            "unit": "iter/sec",
            "range": "stddev: 2.7452851468267063",
            "extra": "mean: 5.584465055999976 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.17525502137607166,
            "unit": "iter/sec",
            "range": "stddev: 2.8219752231207176",
            "extra": "mean: 5.705970602999992 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kai.schlamp@gmail.com",
            "name": "Kai Schlamp",
            "username": "medihack"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "20881737294215697aef32eb3fa2cf04e0436744",
          "message": "Merge pull request #1577 from procrastinate-org/django-db-cleanup-middleware\n\ncontrib/django: auto-close Django DB connections around each task",
          "timestamp": "2026-06-17T12:20:18+02:00",
          "tree_id": "8931df50d8c3e1d65e0fe07a1df3f627634fe790",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/20881737294215697aef32eb3fa2cf04e0436744"
        },
        "date": 1781691830924,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2883501617531749,
            "unit": "iter/sec",
            "range": "stddev: 0.17946634140260784",
            "extra": "mean: 3.4680056842 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5479402079044664,
            "unit": "iter/sec",
            "range": "stddev: 0.03259738777664158",
            "extra": "mean: 1.8250166452000003 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.37835477510226917,
            "unit": "iter/sec",
            "range": "stddev: 0.25306223277683204",
            "extra": "mean: 2.6430220147999988 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6255649552178375,
            "unit": "iter/sec",
            "range": "stddev: 0.25987533085306913",
            "extra": "mean: 1.598555020799998 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.24845477682116726,
            "unit": "iter/sec",
            "range": "stddev: 0.2309123203193351",
            "extra": "mean: 4.024877335000002 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2805083163864106,
            "unit": "iter/sec",
            "range": "stddev: 0.11436878115790064",
            "extra": "mean: 3.5649566932000085 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.35134225747993614,
            "unit": "iter/sec",
            "range": "stddev: 0.11966179562519741",
            "extra": "mean: 2.846227513800005 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.3421350893983555,
            "unit": "iter/sec",
            "range": "stddev: 0.12720157530069864",
            "extra": "mean: 2.9228220985999998 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kai.schlamp@gmail.com",
            "name": "Kai Schlamp",
            "username": "medihack"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3fae034a5b305687a2ca5ea7e3f2d9d4859c92ad",
          "message": "Merge pull request #1578 from procrastinate-org/deflake-test-polling\n\nDeflake test_polling",
          "timestamp": "2026-06-17T15:29:42+02:00",
          "tree_id": "dcfadbc907c11c6074c4fcc695b540cd6e2bda29",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/3fae034a5b305687a2ca5ea7e3f2d9d4859c92ad"
        },
        "date": 1781703192732,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.27932864372544114,
            "unit": "iter/sec",
            "range": "stddev: 0.20449522057118474",
            "extra": "mean: 3.580012370600002 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5342675413606093,
            "unit": "iter/sec",
            "range": "stddev: 0.03500346528210179",
            "extra": "mean: 1.8717214178000006 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.37055053426343276,
            "unit": "iter/sec",
            "range": "stddev: 0.21724128245883623",
            "extra": "mean: 2.6986872437999976 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6052924659297462,
            "unit": "iter/sec",
            "range": "stddev: 0.22310889555823915",
            "extra": "mean: 1.6520939154000076 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.24924629768986128,
            "unit": "iter/sec",
            "range": "stddev: 0.08254882023106234",
            "extra": "mean: 4.012095703199998 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.27636741024403644,
            "unit": "iter/sec",
            "range": "stddev: 0.12194955613036791",
            "extra": "mean: 3.618371641999994 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3242112179379025,
            "unit": "iter/sec",
            "range": "stddev: 0.1202734594657771",
            "extra": "mean: 3.084409004600002 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.3157977808944256,
            "unit": "iter/sec",
            "range": "stddev: 0.1992874386467734",
            "extra": "mean: 3.1665833659999976 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b7072d254f64fd2b1783ff27a6a26df009bd89a3",
          "message": "Lock file maintenance (#1576)\n\nLock file maintenance",
          "timestamp": "2026-06-17T13:50:53Z",
          "tree_id": "f5c996911253cf2eb82f1f508d45f1e0894bce34",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/b7072d254f64fd2b1783ff27a6a26df009bd89a3"
        },
        "date": 1781704472041,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2903934786392256,
            "unit": "iter/sec",
            "range": "stddev: 0.14295920843550874",
            "extra": "mean: 3.443603502000002 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5484053536306777,
            "unit": "iter/sec",
            "range": "stddev: 0.005569297588304711",
            "extra": "mean: 1.823468705000002 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.38947201001302567,
            "unit": "iter/sec",
            "range": "stddev: 0.25627521446901885",
            "extra": "mean: 2.5675786045999955 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6268200513117202,
            "unit": "iter/sec",
            "range": "stddev: 0.24166655806338522",
            "extra": "mean: 1.5953541975999996 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.25113256705582265,
            "unit": "iter/sec",
            "range": "stddev: 0.22230242529470598",
            "extra": "mean: 3.981960650200006 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2841337405248887,
            "unit": "iter/sec",
            "range": "stddev: 0.1113298002330292",
            "extra": "mean: 3.519469381400006 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3221478284552476,
            "unit": "iter/sec",
            "range": "stddev: 0.22005406818749407",
            "extra": "mean: 3.104164956800008 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.35122322653459576,
            "unit": "iter/sec",
            "range": "stddev: 0.10101093668216062",
            "extra": "mean: 2.8471921115999974 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kai.schlamp@gmail.com",
            "name": "Kai Schlamp",
            "username": "medihack"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3d82ddba0ef235a736ea80fc1e68208feeae78b1",
          "message": "Merge pull request #1579 from procrastinate-org/worker-middleware-feature\n\nAdd worker middleware",
          "timestamp": "2026-06-19T18:52:40+02:00",
          "tree_id": "26075c4dda58a1b07dc99ced9a2ae0968cc32bdd",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/3d82ddba0ef235a736ea80fc1e68208feeae78b1"
        },
        "date": 1781888165373,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2903089549643929,
            "unit": "iter/sec",
            "range": "stddev: 0.1303868831867164",
            "extra": "mean: 3.4446061097999974 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5455533671501782,
            "unit": "iter/sec",
            "range": "stddev: 0.013976019271529687",
            "extra": "mean: 1.8330012427999975 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3798674298498921,
            "unit": "iter/sec",
            "range": "stddev: 0.25840566881523835",
            "extra": "mean: 2.6324973435999994 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6211273835756663,
            "unit": "iter/sec",
            "range": "stddev: 0.24261206455094467",
            "extra": "mean: 1.6099757094000011 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.25229097616962304,
            "unit": "iter/sec",
            "range": "stddev: 0.20608590194988824",
            "extra": "mean: 3.963677239599997 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.28219472337299123,
            "unit": "iter/sec",
            "range": "stddev: 0.11835789697931148",
            "extra": "mean: 3.543652369 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3262703832700007,
            "unit": "iter/sec",
            "range": "stddev: 0.22879548477445",
            "extra": "mean: 3.0649426097999934 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.34565906620619063,
            "unit": "iter/sec",
            "range": "stddev: 0.13905741186650278",
            "extra": "mean: 2.893024074199997 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9d7ee553542cf6e19181acc2348311300a8154a7",
          "message": "Update all dependencies to v7 (#1581)\n\nUpdate all dependencies to v7",
          "timestamp": "2026-06-20T03:04:37Z",
          "tree_id": "29b58ec8f6c5d435c3f404211823d75092655e55",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/9d7ee553542cf6e19181acc2348311300a8154a7"
        },
        "date": 1781924954916,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.15559541932396914,
            "unit": "iter/sec",
            "range": "stddev: 0.2938401879675393",
            "extra": "mean: 6.426924419400001 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.26046382752246544,
            "unit": "iter/sec",
            "range": "stddev: 0.13333490817780475",
            "extra": "mean: 3.839304710799999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.19648545645866933,
            "unit": "iter/sec",
            "range": "stddev: 0.6279862521391255",
            "extra": "mean: 5.089435208200001 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.3823936060799657,
            "unit": "iter/sec",
            "range": "stddev: 0.4481952115789234",
            "extra": "mean: 2.6151064874000043 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.20969846747323032,
            "unit": "iter/sec",
            "range": "stddev: 0.9672439097511712",
            "extra": "mean: 4.768752065999996 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.23922867207928314,
            "unit": "iter/sec",
            "range": "stddev: 0.1780334844687873",
            "extra": "mean: 4.1801009524000055 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3016194817250456,
            "unit": "iter/sec",
            "range": "stddev: 0.2131526110952879",
            "extra": "mean: 3.3154357082000216 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.2903307366930148,
            "unit": "iter/sec",
            "range": "stddev: 0.12986432340504198",
            "extra": "mean: 3.4443476821999868 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "28462ad6e549bd8827eb67bfbe8a6519670198e6",
          "message": "Update all dependencies (#1580)\n\nUpdate all dependencies",
          "timestamp": "2026-06-20T03:07:26Z",
          "tree_id": "39bfc63e393ae9f7ec0da7b8b4411b5a315ddb44",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/28462ad6e549bd8827eb67bfbe8a6519670198e6"
        },
        "date": 1781925068725,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.25069523889159795,
            "unit": "iter/sec",
            "range": "stddev: 0.11902550860120502",
            "extra": "mean: 3.988907026800001 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.4910325168443101,
            "unit": "iter/sec",
            "range": "stddev: 0.02033704202339551",
            "extra": "mean: 2.0365250074000016 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.344017626812041,
            "unit": "iter/sec",
            "range": "stddev: 0.23558035190434376",
            "extra": "mean: 2.9068277962000026 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5861869384792803,
            "unit": "iter/sec",
            "range": "stddev: 0.24534472217676837",
            "extra": "mean: 1.7059404336 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.23650689543514086,
            "unit": "iter/sec",
            "range": "stddev: 0.0855769089446965",
            "extra": "mean: 4.228206531400002 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2530823366104653,
            "unit": "iter/sec",
            "range": "stddev: 0.1839115569444366",
            "extra": "mean: 3.951283259799999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3070152933432912,
            "unit": "iter/sec",
            "range": "stddev: 0.06389783993329219",
            "extra": "mean: 3.2571667329999854 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.3135861355868794,
            "unit": "iter/sec",
            "range": "stddev: 0.17491050322652896",
            "extra": "mean: 3.188916493799991 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "372f20bb2c8228e9e471e24a3be093f6c5e44dcb",
          "message": "Lock file maintenance (#1582)\n\nLock file maintenance",
          "timestamp": "2026-06-22T01:58:33Z",
          "tree_id": "92ea5e56dab84b1e74affb010596e15c7a05c4fe",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/372f20bb2c8228e9e471e24a3be093f6c5e44dcb"
        },
        "date": 1782093740342,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.24196357892946815,
            "unit": "iter/sec",
            "range": "stddev: 0.04132470456550756",
            "extra": "mean: 4.132853400600004 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.4731805389108719,
            "unit": "iter/sec",
            "range": "stddev: 0.01468070610304745",
            "extra": "mean: 2.113358259200004 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.32505058984014246,
            "unit": "iter/sec",
            "range": "stddev: 0.2140927962166818",
            "extra": "mean: 3.0764441943999943 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5557880673939032,
            "unit": "iter/sec",
            "range": "stddev: 0.2705466172705612",
            "extra": "mean: 1.7992469768000092 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.22501778624401453,
            "unit": "iter/sec",
            "range": "stddev: 0.07175679671378328",
            "extra": "mean: 4.444093139000029 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.23779415360088904,
            "unit": "iter/sec",
            "range": "stddev: 0.20495404459341743",
            "extra": "mean: 4.205317855200041 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.30954428639426174,
            "unit": "iter/sec",
            "range": "stddev: 0.10602593998823114",
            "extra": "mean: 3.2305555099999994 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.28879406396637625,
            "unit": "iter/sec",
            "range": "stddev: 0.17834922979697104",
            "extra": "mean: 3.4626750504000254 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1433612e9f9460168839130ddd8069126783bd38",
          "message": "Merge pull request #1583 from vipierozan99/retry-strategy-typing-fix\n\nbroaden the type of RetryValue to BaseRetryStrategy",
          "timestamp": "2026-06-22T18:21:39+02:00",
          "tree_id": "46b16be941b25b17d37d3c7803faf1b7e4a140ea",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/1433612e9f9460168839130ddd8069126783bd38"
        },
        "date": 1782145504321,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2958054414620914,
            "unit": "iter/sec",
            "range": "stddev: 0.10607859542558447",
            "extra": "mean: 3.3806004212000063 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5689652257546085,
            "unit": "iter/sec",
            "range": "stddev: 0.018075681851536376",
            "extra": "mean: 1.7575766579999992 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.37900608648876016,
            "unit": "iter/sec",
            "range": "stddev: 0.33097214331339997",
            "extra": "mean: 2.6384800552 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6384737967311481,
            "unit": "iter/sec",
            "range": "stddev: 0.2693968969136938",
            "extra": "mean: 1.566234989000003 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.26864805251019663,
            "unit": "iter/sec",
            "range": "stddev: 0.13808763128811605",
            "extra": "mean: 3.7223422640000137 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2712775575826373,
            "unit": "iter/sec",
            "range": "stddev: 0.09673201981280932",
            "extra": "mean: 3.6862614398000004 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3577933309387435,
            "unit": "iter/sec",
            "range": "stddev: 0.0861508858128118",
            "extra": "mean: 2.7949095568000017 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.3220556242233467,
            "unit": "iter/sec",
            "range": "stddev: 0.055218626949733264",
            "extra": "mean: 3.1050536764000016 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kai.schlamp@gmail.com",
            "name": "Kai Schlamp",
            "username": "medihack"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "19199c1f70ef89245adf12f630c89da103e76529",
          "message": "Merge pull request #1560 from atteahma/external-connection-cancel-status\n\nfeat: add external connection support for job cancellation and status",
          "timestamp": "2026-06-23T19:47:57+02:00",
          "tree_id": "7d12f7687dc9841cc037911814a82cdc74117213",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/19199c1f70ef89245adf12f630c89da103e76529"
        },
        "date": 1782237080776,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2994119106167391,
            "unit": "iter/sec",
            "range": "stddev: 0.021207224464156675",
            "extra": "mean: 3.339880494199997 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.548977186149914,
            "unit": "iter/sec",
            "range": "stddev: 0.011116262302383273",
            "extra": "mean: 1.8215693206000025 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3851655393095754,
            "unit": "iter/sec",
            "range": "stddev: 0.25603136423305095",
            "extra": "mean: 2.5962862664 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6369289389955749,
            "unit": "iter/sec",
            "range": "stddev: 0.2546265946827255",
            "extra": "mean: 1.570033859000003 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.269769533525946,
            "unit": "iter/sec",
            "range": "stddev: 0.06059942285158679",
            "extra": "mean: 3.7068678102000034 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.27882613865496114,
            "unit": "iter/sec",
            "range": "stddev: 0.0811858647019112",
            "extra": "mean: 3.5864643279999995 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3413729066119314,
            "unit": "iter/sec",
            "range": "stddev: 0.1981334066781376",
            "extra": "mean: 2.929347879199997 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.34183633638303856,
            "unit": "iter/sec",
            "range": "stddev: 0.12420756683408841",
            "extra": "mean: 2.9253765430000045 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f099a753730d5492bdebdc1c1f2796ffa5cf5671",
          "message": "Update ewjoachim/python-coverage-comment-action action to v4 (#1590)\n\nUpdate ewjoachim/python-coverage-comment-action action to v4",
          "timestamp": "2026-06-27T01:17:23Z",
          "tree_id": "19443eaa875fdfd68374e2388d981bec94f390d4",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/f099a753730d5492bdebdc1c1f2796ffa5cf5671"
        },
        "date": 1782523290257,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2177828931113471,
            "unit": "iter/sec",
            "range": "stddev: 0.2322921375285826",
            "extra": "mean: 4.591728880600021 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.3984964543873622,
            "unit": "iter/sec",
            "range": "stddev: 0.13846372515791464",
            "extra": "mean: 2.5094326159999922 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3011386672208951,
            "unit": "iter/sec",
            "range": "stddev: 0.2817720944774026",
            "extra": "mean: 3.3207293145999985 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.4942271889079705,
            "unit": "iter/sec",
            "range": "stddev: 0.3024385466390796",
            "extra": "mean: 2.0233609611999896 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.1949325699411993,
            "unit": "iter/sec",
            "range": "stddev: 0.24568700393910164",
            "extra": "mean: 5.129979050200006 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.22426223046909138,
            "unit": "iter/sec",
            "range": "stddev: 0.10859955941128062",
            "extra": "mean: 4.459065612200016 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.2791476035626025,
            "unit": "iter/sec",
            "range": "stddev: 0.10454249792076709",
            "extra": "mean: 3.582334174599987 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.26360054343826805,
            "unit": "iter/sec",
            "range": "stddev: 0.07860479628515245",
            "extra": "mean: 3.7936188862000106 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "13b2205f24a73986fe154b48d028f40766dd9ac4",
          "message": "Lock file maintenance (#1592)\n\nLock file maintenance",
          "timestamp": "2026-07-06T02:46:25Z",
          "tree_id": "fb4add5f3252a89778faab97f5141f5f051abbe8",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/13b2205f24a73986fe154b48d028f40766dd9ac4"
        },
        "date": 1783306360129,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.18119221407829803,
            "unit": "iter/sec",
            "range": "stddev: 1.1233238964126193",
            "extra": "mean: 5.519000940999999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.19518149249727032,
            "unit": "iter/sec",
            "range": "stddev: 1.468711530704489",
            "extra": "mean: 5.123436588200008 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.23135509320088898,
            "unit": "iter/sec",
            "range": "stddev: 0.8447083350057497",
            "extra": "mean: 4.322359997199999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.25800237842340945,
            "unit": "iter/sec",
            "range": "stddev: 1.3302836828095632",
            "extra": "mean: 3.875933261199992 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.15696696766328083,
            "unit": "iter/sec",
            "range": "stddev: 1.266917915098894",
            "extra": "mean: 6.370767142200004 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.10649987950350161,
            "unit": "iter/sec",
            "range": "stddev: 3.3123041422414596",
            "extra": "mean: 9.389681985200003 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.15635358627373125,
            "unit": "iter/sec",
            "range": "stddev: 1.1233572492262553",
            "extra": "mean: 6.395759917199984 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.22065617632376014,
            "unit": "iter/sec",
            "range": "stddev: 0.8307880959459191",
            "extra": "mean: 4.531937499600008 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7feebed54137004c105cb6cd1b657ee1b7ad06e2",
          "message": "Lock file maintenance (#1594)\n\nLock file maintenance",
          "timestamp": "2026-07-13T00:12:57Z",
          "tree_id": "71157738176b2a8f41611c7989336b1bb1e45190",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/7feebed54137004c105cb6cd1b657ee1b7ad06e2"
        },
        "date": 1783901795515,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.25699245132680415,
            "unit": "iter/sec",
            "range": "stddev: 0.09817191040319594",
            "extra": "mean: 3.8911648760000004 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.48905606223579107,
            "unit": "iter/sec",
            "range": "stddev: 0.03503142901178026",
            "extra": "mean: 2.044755350599999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.33893803640641673,
            "unit": "iter/sec",
            "range": "stddev: 0.24340455370706582",
            "extra": "mean: 2.9503917901999985 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6053192423823935,
            "unit": "iter/sec",
            "range": "stddev: 0.22959328618090952",
            "extra": "mean: 1.6520208345999976 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.2240551130609367,
            "unit": "iter/sec",
            "range": "stddev: 0.11053451654142553",
            "extra": "mean: 4.463187589600011 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.25350716815172775,
            "unit": "iter/sec",
            "range": "stddev: 0.08493552338417198",
            "extra": "mean: 3.9446616333999884 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3186795678837884,
            "unit": "iter/sec",
            "range": "stddev: 0.10714753891928375",
            "extra": "mean: 3.1379482740000015 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.3175914619646351,
            "unit": "iter/sec",
            "range": "stddev: 0.10437058618916113",
            "extra": "mean: 3.148699256000003 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4e851847f86bce79eaec276f42b6757020ffdbee",
          "message": "Lock file maintenance (#1600)\n\nLock file maintenance",
          "timestamp": "2026-07-20T03:51:53Z",
          "tree_id": "38b54e64fd765905168790f6303ccc9b5b0ad8be",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/4e851847f86bce79eaec276f42b6757020ffdbee"
        },
        "date": 1784519722104,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2810373391280364,
            "unit": "iter/sec",
            "range": "stddev: 0.11295266353960617",
            "extra": "mean: 3.5582460434000014 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5346270281500932,
            "unit": "iter/sec",
            "range": "stddev: 0.02186779508556555",
            "extra": "mean: 1.8704628598000028 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3745691848882695,
            "unit": "iter/sec",
            "range": "stddev: 0.26732980744364143",
            "extra": "mean: 2.6697337644000014 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6182562516167,
            "unit": "iter/sec",
            "range": "stddev: 0.27410953900140617",
            "extra": "mean: 1.617452306200002 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.2502649909083188,
            "unit": "iter/sec",
            "range": "stddev: 0.1095935411954627",
            "extra": "mean: 3.9957646347999853 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2607981381408108,
            "unit": "iter/sec",
            "range": "stddev: 0.08079429503365533",
            "extra": "mean: 3.834383201999998 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3219286455677732,
            "unit": "iter/sec",
            "range": "stddev: 0.20040976073692313",
            "extra": "mean: 3.1062784059999955 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.32943097226475937,
            "unit": "iter/sec",
            "range": "stddev: 0.13525147038564017",
            "extra": "mean: 3.035537287600005 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c3c6f97e8132ff5fc137066f5da962dcfe6f6152",
          "message": "Lock file maintenance (#1601)\n\nLock file maintenance",
          "timestamp": "2026-07-20T03:58:44Z",
          "tree_id": "9e520a4f21ca60226583a98507ef173db78e0504",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/c3c6f97e8132ff5fc137066f5da962dcfe6f6152"
        },
        "date": 1784520150761,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2487374481752584,
            "unit": "iter/sec",
            "range": "stddev: 0.10495256735955107",
            "extra": "mean: 4.020303365400002 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.47929768759837754,
            "unit": "iter/sec",
            "range": "stddev: 0.02378890045115089",
            "extra": "mean: 2.0863860308000057 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3460273530308306,
            "unit": "iter/sec",
            "range": "stddev: 0.22690980847052683",
            "extra": "mean: 2.8899449457999964 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5816139872736786,
            "unit": "iter/sec",
            "range": "stddev: 0.1887465209305393",
            "extra": "mean: 1.719353423199999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.23579467120795788,
            "unit": "iter/sec",
            "range": "stddev: 0.06078892766070287",
            "extra": "mean: 4.2409779444000035 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.25006122836698064,
            "unit": "iter/sec",
            "range": "stddev: 0.0654252722518667",
            "extra": "mean: 3.9990205859999888 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.2873213882478832,
            "unit": "iter/sec",
            "range": "stddev: 0.1685411060629623",
            "extra": "mean: 3.480423111199997 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.3059445299040141,
            "unit": "iter/sec",
            "range": "stddev: 0.1746562872745338",
            "extra": "mean: 3.2685663650000096 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kai.schlamp@gmail.com",
            "name": "Kai Schlamp",
            "username": "medihack"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "575d0167bb3a30469f6b90856797bfb7d09dc2e3",
          "message": "Merge pull request #1501 from mhumzaarain/Verbosity_Fix\n\nFixes PROCRASTINATE_VERBOSITY to PROCRASTINATE_VERBOSE and adds a new --log-level option for granular log level control.",
          "timestamp": "2026-07-31T10:13:31+02:00",
          "tree_id": "7515bd4b9c2541a23048b08e975cb8c6105de38f",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/575d0167bb3a30469f6b90856797bfb7d09dc2e3"
        },
        "date": 1785485812705,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.29780840295863353,
            "unit": "iter/sec",
            "range": "stddev: 0.13578275727524958",
            "extra": "mean: 3.357863613200004 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5531445658727985,
            "unit": "iter/sec",
            "range": "stddev: 0.021283292358385338",
            "extra": "mean: 1.807845655 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.387411582606085,
            "unit": "iter/sec",
            "range": "stddev: 0.2782738723801544",
            "extra": "mean: 2.5812341316000014 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6405695245632914,
            "unit": "iter/sec",
            "range": "stddev: 0.26175606627599673",
            "extra": "mean: 1.5611107954000005 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.26837711762783517,
            "unit": "iter/sec",
            "range": "stddev: 0.08817784079260779",
            "extra": "mean: 3.7261000819999994 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2938808098452759,
            "unit": "iter/sec",
            "range": "stddev: 0.059971726881031306",
            "extra": "mean: 3.402740044600006 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.35919481133049,
            "unit": "iter/sec",
            "range": "stddev: 0.10200039335169878",
            "extra": "mean: 2.7840045804000058 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.3435868248489167,
            "unit": "iter/sec",
            "range": "stddev: 0.08024636917438352",
            "extra": "mean: 2.910472485199989 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d9cf91de96611d5da2fee9c48762cdd297d5ba6c",
          "message": "Update astral-sh/setup-uv action to v9 (#1602)\n\nUpdate astral-sh/setup-uv action to v9",
          "timestamp": "2026-07-31T08:17:17Z",
          "tree_id": "a9726f96d6f8315548e642ff5c9c28ca3c2a91d1",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/d9cf91de96611d5da2fee9c48762cdd297d5ba6c"
        },
        "date": 1785486069991,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2530622516201023,
            "unit": "iter/sec",
            "range": "stddev: 0.02064811856643083",
            "extra": "mean: 3.9515968644 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.49280393069056927,
            "unit": "iter/sec",
            "range": "stddev: 0.013320277139012156",
            "extra": "mean: 2.0292045938000003 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3454621703134157,
            "unit": "iter/sec",
            "range": "stddev: 0.21640718597918038",
            "extra": "mean: 2.8946729510000013 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5710268887959985,
            "unit": "iter/sec",
            "range": "stddev: 0.2834396226015086",
            "extra": "mean: 1.7512310184 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.21720047083371402,
            "unit": "iter/sec",
            "range": "stddev: 0.07315448034477413",
            "extra": "mean: 4.6040415850000045 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2450358212214069,
            "unit": "iter/sec",
            "range": "stddev: 0.17032113038258742",
            "extra": "mean: 4.081035968599997 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.2814138679407955,
            "unit": "iter/sec",
            "range": "stddev: 0.10210265183058884",
            "extra": "mean: 3.5534851473999938 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.292859978778043,
            "unit": "iter/sec",
            "range": "stddev: 0.1462335816396683",
            "extra": "mean: 3.414601080600005 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bb093154e38182901154ffcc45420e85f8a60b55",
          "message": "Merge pull request #1607 from procrastinate-org/prek\n\nFinish switch to prek, remove versions from .pre-commit-config.yaml",
          "timestamp": "2026-08-09T20:56:07+02:00",
          "tree_id": "cdf0824d2b1ff4f57d5a4534fe37afd95e4caef9",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/bb093154e38182901154ffcc45420e85f8a60b55"
        },
        "date": 1786301974282,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.28400244300764504,
            "unit": "iter/sec",
            "range": "stddev: 0.19440099852177353",
            "extra": "mean: 3.5210964716000035 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5397928821145662,
            "unit": "iter/sec",
            "range": "stddev: 0.00880027411671148",
            "extra": "mean: 1.8525624051999983 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3859537464465167,
            "unit": "iter/sec",
            "range": "stddev: 0.2689240833701493",
            "extra": "mean: 2.590984047200004 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6255754181887059,
            "unit": "iter/sec",
            "range": "stddev: 0.2702494198877081",
            "extra": "mean: 1.5985282843999926 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.24646081317248655,
            "unit": "iter/sec",
            "range": "stddev: 0.1734441129960252",
            "extra": "mean: 4.057440155 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2766615121010074,
            "unit": "iter/sec",
            "range": "stddev: 0.11634773571121904",
            "extra": "mean: 3.6145251733999997 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.31236937813708415,
            "unit": "iter/sec",
            "range": "stddev: 0.17585416508234297",
            "extra": "mean: 3.2013381271999948 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.34690194018786114,
            "unit": "iter/sec",
            "range": "stddev: 0.13153406001674442",
            "extra": "mean: 2.882659000000001 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0134e414245db68bdc307360b04a111cc8c29791",
          "message": "Merge pull request #1608 from procrastinate-org/coverage-permissions\n\nRestore the coverage comment's token permissions",
          "timestamp": "2026-08-09T21:03:23+02:00",
          "tree_id": "3efbe035dbbf5bb31c9ea73a39fcb9385e0b1899",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/0134e414245db68bdc307360b04a111cc8c29791"
        },
        "date": 1786302410949,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2937301941082311,
            "unit": "iter/sec",
            "range": "stddev: 0.013632301473896056",
            "extra": "mean: 3.404484864199998 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5260633078809465,
            "unit": "iter/sec",
            "range": "stddev: 0.026713333816432407",
            "extra": "mean: 1.9009118959999967 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3722814121676139,
            "unit": "iter/sec",
            "range": "stddev: 0.28588611451966767",
            "extra": "mean: 2.6861400202000025 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6469922894379491,
            "unit": "iter/sec",
            "range": "stddev: 0.23693805565854137",
            "extra": "mean: 1.5456134737999947 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.2491664275826335,
            "unit": "iter/sec",
            "range": "stddev: 0.1878989979190654",
            "extra": "mean: 4.013381777400008 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2840220822295111,
            "unit": "iter/sec",
            "range": "stddev: 0.0668669998168979",
            "extra": "mean: 3.5208529990000046 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.340220469299716,
            "unit": "iter/sec",
            "range": "stddev: 0.09052045724625037",
            "extra": "mean: 2.9392705326000055 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.3360430531886212,
            "unit": "iter/sec",
            "range": "stddev: 0.18872914401281904",
            "extra": "mean: 2.9758091723999995 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ad1ee3f5e2157bbecdd0e2d214bc99b46b99f0d9",
          "message": "Merge pull request #1609 from procrastinate-org/uv-frozen\n\nPin CI to the committed lockfile",
          "timestamp": "2026-08-09T23:04:02+02:00",
          "tree_id": "e1f72bde36a54a0ba68290228e0df680df583202",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/ad1ee3f5e2157bbecdd0e2d214bc99b46b99f0d9"
        },
        "date": 1786309674455,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.24554936131301602,
            "unit": "iter/sec",
            "range": "stddev: 0.1236883983118088",
            "extra": "mean: 4.072500920600001 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.4857038344279909,
            "unit": "iter/sec",
            "range": "stddev: 0.010529714531343666",
            "extra": "mean: 2.0588678307999997 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.336199607819002,
            "unit": "iter/sec",
            "range": "stddev: 0.21163296624376443",
            "extra": "mean: 2.9744234578000004 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5641112370727244,
            "unit": "iter/sec",
            "range": "stddev: 0.2770786862966358",
            "extra": "mean: 1.7727000178000025 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.2331206973588352,
            "unit": "iter/sec",
            "range": "stddev: 0.07215129397567702",
            "extra": "mean: 4.289623406800007 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2439012674059848,
            "unit": "iter/sec",
            "range": "stddev: 0.1369315582695195",
            "extra": "mean: 4.100019695000003 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.2920233025706265,
            "unit": "iter/sec",
            "range": "stddev: 0.11157186275992168",
            "extra": "mean: 3.424384256999997 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.29219663373823174,
            "unit": "iter/sec",
            "range": "stddev: 0.16347184575125098",
            "extra": "mean: 3.4223529108000035 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9500b8c9c1f1de6ad24f9cda8bd6ab8eb01e3dd6",
          "message": "Merge pull request #1610 from procrastinate-org/coverage-permissions\n\nRestore the coverage job's write permissions",
          "timestamp": "2026-08-12T21:42:13+02:00",
          "tree_id": "21ae06b54c86a0bb294711150178566f14fb723c",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/9500b8c9c1f1de6ad24f9cda8bd6ab8eb01e3dd6"
        },
        "date": 1786563938987,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2878115691283614,
            "unit": "iter/sec",
            "range": "stddev: 0.1760306882358835",
            "extra": "mean: 3.4744954938000037 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5464590520280588,
            "unit": "iter/sec",
            "range": "stddev: 0.010456813832357574",
            "extra": "mean: 1.8299632814000006 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3823448972358416,
            "unit": "iter/sec",
            "range": "stddev: 0.2561799285966205",
            "extra": "mean: 2.615439638999996 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6292793584284515,
            "unit": "iter/sec",
            "range": "stddev: 0.26109488484296595",
            "extra": "mean: 1.5891193419999952 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.2535984933630738,
            "unit": "iter/sec",
            "range": "stddev: 0.22295845324659525",
            "extra": "mean: 3.943241092399995 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.29011553624128406,
            "unit": "iter/sec",
            "range": "stddev: 0.04889873316983195",
            "extra": "mean: 3.4469026131999954 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3589487274213383,
            "unit": "iter/sec",
            "range": "stddev: 0.1333146439002339",
            "extra": "mean: 2.785913205999998 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.30350381655144887,
            "unit": "iter/sec",
            "range": "stddev: 0.09847702496189112",
            "extra": "mean: 3.2948514827999986 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "458c3af886ee29cf36a8b0d0e7afcf49be7ca7e8",
          "message": "Update all dependencies (#1589)\n\nUpdate pypa/gh-action-pypi-publish action to v1.14.2",
          "timestamp": "2026-08-12T19:52:00Z",
          "tree_id": "1810440f26f04ec95b631711e3b9474b5b01a162",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/458c3af886ee29cf36a8b0d0e7afcf49be7ca7e8"
        },
        "date": 1786564539022,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2554248253513561,
            "unit": "iter/sec",
            "range": "stddev: 0.15050267062869718",
            "extra": "mean: 3.9150462318000008 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5027446551114744,
            "unit": "iter/sec",
            "range": "stddev: 0.007772817828474642",
            "extra": "mean: 1.9890813156000007 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3535203198552132,
            "unit": "iter/sec",
            "range": "stddev: 0.2150968614693008",
            "extra": "mean: 2.8286917154000006 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6176751125225912,
            "unit": "iter/sec",
            "range": "stddev: 0.22286323359964344",
            "extra": "mean: 1.6189740848000014 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.22675501724459485,
            "unit": "iter/sec",
            "range": "stddev: 0.12869732798207598",
            "extra": "mean: 4.410045749599999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2577113580076995,
            "unit": "iter/sec",
            "range": "stddev: 0.07854895398878124",
            "extra": "mean: 3.88031015680001 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.32079063293281657,
            "unit": "iter/sec",
            "range": "stddev: 0.09813142147649793",
            "extra": "mean: 3.1172980048000056 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.31937591273092725,
            "unit": "iter/sec",
            "range": "stddev: 0.06588043180366111",
            "extra": "mean: 3.131106511600001 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a6dd948eda5c2ad6b17695ce66a4bd2aec798ea9",
          "message": "Lock file maintenance (#1604)\n\nLock file maintenance",
          "timestamp": "2026-08-12T21:36:50Z",
          "tree_id": "75cd694aa2c3e238c09a37b9ceed59c65ae5cac2",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/a6dd948eda5c2ad6b17695ce66a4bd2aec798ea9"
        },
        "date": 1786570816018,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.28467204599737683,
            "unit": "iter/sec",
            "range": "stddev: 0.18367684243693952",
            "extra": "mean: 3.5128141805999973 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5495079961637933,
            "unit": "iter/sec",
            "range": "stddev: 0.024873106416262277",
            "extra": "mean: 1.8198097333999983 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3937752749557817,
            "unit": "iter/sec",
            "range": "stddev: 0.23960771885927587",
            "extra": "mean: 2.539519526999996 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6257555370007178,
            "unit": "iter/sec",
            "range": "stddev: 0.279281761653355",
            "extra": "mean: 1.5980681605999962 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.2536432293436674,
            "unit": "iter/sec",
            "range": "stddev: 0.2079179164470096",
            "extra": "mean: 3.9425456086000055 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.28374926151807267,
            "unit": "iter/sec",
            "range": "stddev: 0.12898445879424386",
            "extra": "mean: 3.524238247000011 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3307286778012766,
            "unit": "iter/sec",
            "range": "stddev: 0.14900945437646324",
            "extra": "mean: 3.0236265166000065 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.3478881739478532,
            "unit": "iter/sec",
            "range": "stddev: 0.16700306200621637",
            "extra": "mean: 2.874486903799999 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3559ad0e4bcda6b28e6109a63ad0df4f32698800",
          "message": "Update astral-sh/setup-uv action to v10 (#1611)\n\nUpdate astral-sh/setup-uv action to v10",
          "timestamp": "2026-08-12T21:52:38Z",
          "tree_id": "4af2350c497f088956079010c22a481f2c529605",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/3559ad0e4bcda6b28e6109a63ad0df4f32698800"
        },
        "date": 1786571763823,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.29082702656972453,
            "unit": "iter/sec",
            "range": "stddev: 0.15442654057880392",
            "extra": "mean: 3.438469979200005 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5402946800013039,
            "unit": "iter/sec",
            "range": "stddev: 0.022133572544702718",
            "extra": "mean: 1.8508418405999976 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.37254867200386094,
            "unit": "iter/sec",
            "range": "stddev: 0.2861866991636161",
            "extra": "mean: 2.6842130308000036 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6177480796212161,
            "unit": "iter/sec",
            "range": "stddev: 0.27648579053663364",
            "extra": "mean: 1.6187828550000005 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.24366243601780965,
            "unit": "iter/sec",
            "range": "stddev: 0.1660969123548236",
            "extra": "mean: 4.104038424400011 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2767221822264491,
            "unit": "iter/sec",
            "range": "stddev: 0.08807474419973108",
            "extra": "mean: 3.6137327045999994 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3237066700278518,
            "unit": "iter/sec",
            "range": "stddev: 0.1473461829519124",
            "extra": "mean: 3.089216542600002 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.35105945403430566,
            "unit": "iter/sec",
            "range": "stddev: 0.08400041241547343",
            "extra": "mean: 2.8485203532000014 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6e1f50c556e589da706e4652c0c1a371c533f879",
          "message": "Update astral-sh/setup-uv action to v10.0.1 (#1612)\n\nUpdate astral-sh/setup-uv action to v10.0.1",
          "timestamp": "2026-08-15T02:03:57Z",
          "tree_id": "b86a2973ca5b3b80d20609085ac8a382d7613cb6",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/6e1f50c556e589da706e4652c0c1a371c533f879"
        },
        "date": 1786759651020,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2817208887199316,
            "unit": "iter/sec",
            "range": "stddev: 0.12238147114050527",
            "extra": "mean: 3.5496125422000007 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5359483122726688,
            "unit": "iter/sec",
            "range": "stddev: 0.025628246545231815",
            "extra": "mean: 1.8658515702000016 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3702397232758648,
            "unit": "iter/sec",
            "range": "stddev: 0.2598554131583538",
            "extra": "mean: 2.700952753399997 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.628906346112612,
            "unit": "iter/sec",
            "range": "stddev: 0.25550117662190297",
            "extra": "mean: 1.5900618688000008 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.25780130118680294,
            "unit": "iter/sec",
            "range": "stddev: 0.09627155046424098",
            "extra": "mean: 3.8789563721999967 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.28284682016089235,
            "unit": "iter/sec",
            "range": "stddev: 0.0517640469986835",
            "extra": "mean: 3.535482560600002 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.31958693898452584,
            "unit": "iter/sec",
            "range": "stddev: 0.17600181328066136",
            "extra": "mean: 3.129039012600009 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.3280398373840686,
            "unit": "iter/sec",
            "range": "stddev: 0.23395298655797753",
            "extra": "mean: 3.0484102417999965 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f39f20e4ebf1e375a54c2508d70be9e06848d053",
          "message": "Merge pull request #1615 from procrastinate-org/renovate/lock-file-maintenance\n\nLock file maintenance -- manual edition",
          "timestamp": "2026-08-18T23:44:46+02:00",
          "tree_id": "2e3361533753537b8a68e5f4e59e700e337bf40f",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/f39f20e4ebf1e375a54c2508d70be9e06848d053"
        },
        "date": 1787089721918,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.23193732161186564,
            "unit": "iter/sec",
            "range": "stddev: 0.1939647500891843",
            "extra": "mean: 4.3115096485999995 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.47887304367062206,
            "unit": "iter/sec",
            "range": "stddev: 0.019164326180372233",
            "extra": "mean: 2.0882361477999978 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3192777492060977,
            "unit": "iter/sec",
            "range": "stddev: 0.3097730818856613",
            "extra": "mean: 3.1320691858000034 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5553002396113889,
            "unit": "iter/sec",
            "range": "stddev: 0.28658170979059905",
            "extra": "mean: 1.8008276039999942 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.22475078626721828,
            "unit": "iter/sec",
            "range": "stddev: 0.059544624284991236",
            "extra": "mean: 4.449372643399994 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.24513758661364152,
            "unit": "iter/sec",
            "range": "stddev: 0.06143293576921448",
            "extra": "mean: 4.0793417843999915 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.29830428194118935,
            "unit": "iter/sec",
            "range": "stddev: 0.1654905691529756",
            "extra": "mean: 3.352281749000002 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.2811981991071434,
            "unit": "iter/sec",
            "range": "stddev: 0.21272414745528193",
            "extra": "mean: 3.5562105418000045 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bbeab37b66bdd6d0f9137c2aa0563e9d4a978144",
          "message": "Merge pull request #1616 from procrastinate-org/fix-side-task-cancellation-deadlock\n\nFix worker shutdown hanging on side tasks that ignore cancellation",
          "timestamp": "2026-08-22T09:44:08+02:00",
          "tree_id": "6fd022f8ba1fac4939eff29bb8844c3191261a9e",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/bbeab37b66bdd6d0f9137c2aa0563e9d4a978144"
        },
        "date": 1787384872302,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.24282570404742437,
            "unit": "iter/sec",
            "range": "stddev: 0.021648083201857432",
            "extra": "mean: 4.118180173400003 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.47549875705361955,
            "unit": "iter/sec",
            "range": "stddev: 0.02021948146774653",
            "extra": "mean: 2.103054918999999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3187708290270808,
            "unit": "iter/sec",
            "range": "stddev: 0.2874136697756619",
            "extra": "mean: 3.137049908400013 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.585578456663773,
            "unit": "iter/sec",
            "range": "stddev: 0.18757225027862073",
            "extra": "mean: 1.7077130973999943 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.22822077161769802,
            "unit": "iter/sec",
            "range": "stddev: 0.052723268970579044",
            "extra": "mean: 4.381722105799997 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2473008291159345,
            "unit": "iter/sec",
            "range": "stddev: 0.06702158690707764",
            "extra": "mean: 4.043658096799993 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.29084451850172033,
            "unit": "iter/sec",
            "range": "stddev: 0.10072393903306913",
            "extra": "mean: 3.438263183200013 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.29175392392209576,
            "unit": "iter/sec",
            "range": "stddev: 0.23035299984112265",
            "extra": "mean: 3.427546017399993 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "de085def0e3d74638787792045c18fb3ad6df5c4",
          "message": "Merge pull request #1617 from procrastinate-org/fix-heartbeat-test-clock-skew\n\nCompare heartbeats against the database clock, not the local one",
          "timestamp": "2026-08-22T09:44:51+02:00",
          "tree_id": "32a23d77ec780ea1f42491f38d74af7f41d7f2ab",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/de085def0e3d74638787792045c18fb3ad6df5c4"
        },
        "date": 1787385032604,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2199235277510831,
            "unit": "iter/sec",
            "range": "stddev: 0.6197145873759962",
            "extra": "mean: 4.547035100000005 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.40751015878774005,
            "unit": "iter/sec",
            "range": "stddev: 0.1369020654229717",
            "extra": "mean: 2.4539265548 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.35355219531558796,
            "unit": "iter/sec",
            "range": "stddev: 0.27938075069239454",
            "extra": "mean: 2.8284366870000044 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.496751198875139,
            "unit": "iter/sec",
            "range": "stddev: 0.4202383543920051",
            "extra": "mean: 2.013080194400004 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.136621500008082,
            "unit": "iter/sec",
            "range": "stddev: 3.4077366156050135",
            "extra": "mean: 7.319492173200001 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.12302901134013819,
            "unit": "iter/sec",
            "range": "stddev: 2.751451683686326",
            "extra": "mean: 8.128164155000002 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.13669406341630852,
            "unit": "iter/sec",
            "range": "stddev: 1.0373520403094827",
            "extra": "mean: 7.315606654800002 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.1713725697009307,
            "unit": "iter/sec",
            "range": "stddev: 1.8336263125886927",
            "extra": "mean: 5.835239570399983 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6747d941a3ba440454e7f8cbe9747441db08d5c1",
          "message": "Lock file maintenance (#1621)\n\nLock file maintenance",
          "timestamp": "2026-08-24T02:15:55Z",
          "tree_id": "267a6705affec8f56168641f9c8d20eea13fadc7",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/6747d941a3ba440454e7f8cbe9747441db08d5c1"
        },
        "date": 1787537981574,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2382498751637484,
            "unit": "iter/sec",
            "range": "stddev: 0.17478618087265468",
            "extra": "mean: 4.197273972599999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.4772912690448987,
            "unit": "iter/sec",
            "range": "stddev: 0.021079748801076194",
            "extra": "mean: 2.0951566995999884 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3171906353966209,
            "unit": "iter/sec",
            "range": "stddev: 0.2821744759353848",
            "extra": "mean: 3.152678195400006 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5565005631981051,
            "unit": "iter/sec",
            "range": "stddev: 0.2850300646532244",
            "extra": "mean: 1.7969433745999936 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.22520410708542146,
            "unit": "iter/sec",
            "range": "stddev: 0.05737051453122997",
            "extra": "mean: 4.44041635360004 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.24331138892117654,
            "unit": "iter/sec",
            "range": "stddev: 0.043931837281814046",
            "extra": "mean: 4.109959687599996 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.28117265586231377,
            "unit": "iter/sec",
            "range": "stddev: 0.14417030955057838",
            "extra": "mean: 3.5565336072000036 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.2928617592939538,
            "unit": "iter/sec",
            "range": "stddev: 0.10111223696734713",
            "extra": "mean: 3.4145803207999963 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b4c3cb6fdef64a1b767e8ce9dbd28a84757e291d",
          "message": "Merge pull request #1620 from procrastinate-org/fix-acceptance-flakes\n\nWait for the lock holder to be running in test_lock",
          "timestamp": "2026-08-26T14:16:52+02:00",
          "tree_id": "ac623d7b804a3d84b3e8df6f61c72addf216e3ca",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/b4c3cb6fdef64a1b767e8ce9dbd28a84757e291d"
        },
        "date": 1787746815782,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.28538582710983035,
            "unit": "iter/sec",
            "range": "stddev: 0.13296424760118622",
            "extra": "mean: 3.504028248800006 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5300018294603137,
            "unit": "iter/sec",
            "range": "stddev: 0.013911232171232005",
            "extra": "mean: 1.8867859400000042 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.37320277098916405,
            "unit": "iter/sec",
            "range": "stddev: 0.24364059297438725",
            "extra": "mean: 2.6795085078 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6161644475181648,
            "unit": "iter/sec",
            "range": "stddev: 0.24433020100542044",
            "extra": "mean: 1.6229433619999951 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.24447987974938248,
            "unit": "iter/sec",
            "range": "stddev: 0.16242441483732045",
            "extra": "mean: 4.090316148000011 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.28356769587015335,
            "unit": "iter/sec",
            "range": "stddev: 0.05637703785872247",
            "extra": "mean: 3.5264947826000026 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.31376448265086104,
            "unit": "iter/sec",
            "range": "stddev: 0.2029189318546333",
            "extra": "mean: 3.187103879800003 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.3426485626051755,
            "unit": "iter/sec",
            "range": "stddev: 0.11926141477214411",
            "extra": "mean: 2.9184421273999988 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5d81981aa02f9e9c3ade1473ea23005ed3cd2d58",
          "message": "Merge pull request #1619 from procrastinate-org/fix-ci-flaky-infra\n\nGive the zipball download a timeout and retry it",
          "timestamp": "2026-08-26T14:17:17+02:00",
          "tree_id": "24518a57b9cfb5d405daae8c11b6c5ddc7f89c03",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/5d81981aa02f9e9c3ade1473ea23005ed3cd2d58"
        },
        "date": 1787746884649,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.21935788380808244,
            "unit": "iter/sec",
            "range": "stddev: 0.1922213750776401",
            "extra": "mean: 4.558760244399997 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.4562783293735539,
            "unit": "iter/sec",
            "range": "stddev: 0.009145360156548361",
            "extra": "mean: 2.1916447387999938 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.2973543459838917,
            "unit": "iter/sec",
            "range": "stddev: 0.3112490905457054",
            "extra": "mean: 3.3629910358000017 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5306176098231741,
            "unit": "iter/sec",
            "range": "stddev: 0.3012045266062365",
            "extra": "mean: 1.884596329799996 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.20406718876911095,
            "unit": "iter/sec",
            "range": "stddev: 0.12989792171566783",
            "extra": "mean: 4.900346822199998 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.22361783923514852,
            "unit": "iter/sec",
            "range": "stddev: 0.09145344574181126",
            "extra": "mean: 4.471915136200005 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.2725076120902917,
            "unit": "iter/sec",
            "range": "stddev: 0.1739609291754723",
            "extra": "mean: 3.6696222624000088 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.27896079045152244,
            "unit": "iter/sec",
            "range": "stddev: 0.19250389503559565",
            "extra": "mean: 3.5847331747999873 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fbb5dde55ec46b0afe68c395c51aa1e44dbef8de",
          "message": "Merge pull request #1614 from procrastinate-org/dependabot/uv/sqlparse-0.6.0\n\nBump sqlparse from 0.5.5 to 0.6.0",
          "timestamp": "2026-08-26T14:17:29+02:00",
          "tree_id": "24518a57b9cfb5d405daae8c11b6c5ddc7f89c03",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/fbb5dde55ec46b0afe68c395c51aa1e44dbef8de"
        },
        "date": 1787746905573,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.30140327441389986,
            "unit": "iter/sec",
            "range": "stddev: 0.1016387091391809",
            "extra": "mean: 3.3178139883999975 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.56059535670874,
            "unit": "iter/sec",
            "range": "stddev: 0.015761749459004402",
            "extra": "mean: 1.783817843 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.390000461274605,
            "unit": "iter/sec",
            "range": "stddev: 0.28320353163168493",
            "extra": "mean: 2.5640995314000037 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6364560370626685,
            "unit": "iter/sec",
            "range": "stddev: 0.2630507174012317",
            "extra": "mean: 1.5712004314000012 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.2712443625853314,
            "unit": "iter/sec",
            "range": "stddev: 0.07543950382294662",
            "extra": "mean: 3.6867125659999944 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2824064762159823,
            "unit": "iter/sec",
            "range": "stddev: 0.10104117672335777",
            "extra": "mean: 3.540995282399996 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.35463533364422967,
            "unit": "iter/sec",
            "range": "stddev: 0.12128579791849638",
            "extra": "mean: 2.819797987200002 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.33177799051743834,
            "unit": "iter/sec",
            "range": "stddev: 0.11114396103146246",
            "extra": "mean: 3.014063706999997 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "99b634d02e92c4f6b261a8e59ad17c0c8a715558",
          "message": "Merge pull request #1618 from procrastinate-org/fix-signal-handler-race\n\nWait for the signal handler before signalling the worker",
          "timestamp": "2026-08-26T14:17:47+02:00",
          "tree_id": "448279f4bbb1ccc9e1bf63c2cb27b0394158edf8",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/99b634d02e92c4f6b261a8e59ad17c0c8a715558"
        },
        "date": 1787746963189,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.23795673520754143,
            "unit": "iter/sec",
            "range": "stddev: 0.17530048902123285",
            "extra": "mean: 4.202444613 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.4742588070610751,
            "unit": "iter/sec",
            "range": "stddev: 0.012305477530176604",
            "extra": "mean: 2.108553357599999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3224252341390738,
            "unit": "iter/sec",
            "range": "stddev: 0.2885981248355143",
            "extra": "mean: 3.101494219800003 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5505899793792096,
            "unit": "iter/sec",
            "range": "stddev: 0.2876386622013969",
            "extra": "mean: 1.816233563000003 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.23239018540839207,
            "unit": "iter/sec",
            "range": "stddev: 0.08192160815869215",
            "extra": "mean: 4.303107716199998 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2492360828572455,
            "unit": "iter/sec",
            "range": "stddev: 0.04990346700968547",
            "extra": "mean: 4.01226013719999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.27835917100560875,
            "unit": "iter/sec",
            "range": "stddev: 0.14243599779365151",
            "extra": "mean: 3.5924808813999904 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.2927350075972074,
            "unit": "iter/sec",
            "range": "stddev: 0.19135706957647486",
            "extra": "mean: 3.41605880420002 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "509487b0765c3a95be93424ec5c844d8e306c089",
          "message": "Lock file maintenance (#1622)\n\nLock file maintenance",
          "timestamp": "2026-08-31T01:28:20Z",
          "tree_id": "f9cafc23a02e34f991deb12bf38d2524fac4bef3",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/509487b0765c3a95be93424ec5c844d8e306c089"
        },
        "date": 1788139922484,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.24391269222161122,
            "unit": "iter/sec",
            "range": "stddev: 0.227567631444955",
            "extra": "mean: 4.099827650999941 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.4884274774119659,
            "unit": "iter/sec",
            "range": "stddev: 0.015810069155972915",
            "extra": "mean: 2.0473868613999913 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.33060801170256987,
            "unit": "iter/sec",
            "range": "stddev: 0.27824016998342965",
            "extra": "mean: 3.0247300869999663 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5910947677684768,
            "unit": "iter/sec",
            "range": "stddev: 0.23148324208102675",
            "extra": "mean: 1.691776098399987 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.22598340162445832,
            "unit": "iter/sec",
            "range": "stddev: 0.08150869830543923",
            "extra": "mean: 4.425103759000012 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.24282680564748155,
            "unit": "iter/sec",
            "range": "stddev: 0.0688932017378016",
            "extra": "mean: 4.118161491 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.30340193936708915,
            "unit": "iter/sec",
            "range": "stddev: 0.12559921230969362",
            "extra": "mean: 3.295957837600008 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.31006675724633015,
            "unit": "iter/sec",
            "range": "stddev: 0.10744144919844945",
            "extra": "mean: 3.2251119367999763 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "677e6d05f116e9f7c57dc4e8e56e75cd458536df",
          "message": "Lock file maintenance (#1623)\n\nLock file maintenance",
          "timestamp": "2026-09-07T01:32:53Z",
          "tree_id": "d58774a3205e3abd14a188673ab80a5a57882a0f",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/677e6d05f116e9f7c57dc4e8e56e75cd458536df"
        },
        "date": 1788745303610,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.1008750967684792,
            "unit": "iter/sec",
            "range": "stddev: 2.403806344016993",
            "extra": "mean: 9.913249474199995 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.1415915153290961,
            "unit": "iter/sec",
            "range": "stddev: 1.863667606971957",
            "extra": "mean: 7.062570081799999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.14312968364092127,
            "unit": "iter/sec",
            "range": "stddev: 1.3279260619565054",
            "extra": "mean: 6.986670930600008 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.21905242925329255,
            "unit": "iter/sec",
            "range": "stddev: 0.7767062432875872",
            "extra": "mean: 4.5651171429999975 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.10888359622747351,
            "unit": "iter/sec",
            "range": "stddev: 0.7205037376458134",
            "extra": "mean: 9.184119873399993 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.08973413072092402,
            "unit": "iter/sec",
            "range": "stddev: 1.7428309073449537",
            "extra": "mean: 11.14403172980002 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.08843636473031416,
            "unit": "iter/sec",
            "range": "stddev: 3.3913046140064536",
            "extra": "mean: 11.307565649600031 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.11528126500072343,
            "unit": "iter/sec",
            "range": "stddev: 1.9976538647273387",
            "extra": "mean: 8.674436388199979 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "85e97bc3db1d49473bc7af2963b8d7870c2fffe2",
          "message": "Update astral-sh/setup-uv action to v10.1.0 (#1625)\n\nUpdate astral-sh/setup-uv action to v10.1.0",
          "timestamp": "2026-09-12T01:56:05Z",
          "tree_id": "1e4fdbb52881c651d11e5187e44de6eaffdedc71",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/85e97bc3db1d49473bc7af2963b8d7870c2fffe2"
        },
        "date": 1789178394458,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.23980897494659956,
            "unit": "iter/sec",
            "range": "stddev: 0.07852288112726738",
            "extra": "mean: 4.169985715600006 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.4724979092595942,
            "unit": "iter/sec",
            "range": "stddev: 0.028779375719807734",
            "extra": "mean: 2.116411481199998 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.316440862115837,
            "unit": "iter/sec",
            "range": "stddev: 0.2893548633870117",
            "extra": "mean: 3.160148134199994 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6540023543145618,
            "unit": "iter/sec",
            "range": "stddev: 0.0346552532360239",
            "extra": "mean: 1.5290464833999977 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.2225160784388487,
            "unit": "iter/sec",
            "range": "stddev: 0.0780629288848584",
            "extra": "mean: 4.494057270000008 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.24138006127986322,
            "unit": "iter/sec",
            "range": "stddev: 0.09314031937005662",
            "extra": "mean: 4.142844254399995 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.28681860982067187,
            "unit": "iter/sec",
            "range": "stddev: 0.08716558262022983",
            "extra": "mean: 3.486524115799989 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.28264552220086386,
            "unit": "iter/sec",
            "range": "stddev: 0.18533407905269264",
            "extra": "mean: 3.5380005040000015 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b00bb47d7c241762f10667612192b115bc2d1e25",
          "message": "Lock file maintenance (#1626)\n\nLock file maintenance",
          "timestamp": "2026-09-14T00:41:44Z",
          "tree_id": "d8f265da9ab0cefd1869e1be6d7b9cf469f73cb5",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/b00bb47d7c241762f10667612192b115bc2d1e25"
        },
        "date": 1789346735864,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.22713933682696072,
            "unit": "iter/sec",
            "range": "stddev: 0.2143414580337042",
            "extra": "mean: 4.402583955599994 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.46107263887251415,
            "unit": "iter/sec",
            "range": "stddev: 0.02420668542330884",
            "extra": "mean: 2.1688556546000086 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3110937344299633,
            "unit": "iter/sec",
            "range": "stddev: 0.3251159221124259",
            "extra": "mean: 3.2144652537999945 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5462717956127453,
            "unit": "iter/sec",
            "range": "stddev: 0.29107544303219823",
            "extra": "mean: 1.8305905741999993 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.22118607250692557,
            "unit": "iter/sec",
            "range": "stddev: 0.05764149341891921",
            "extra": "mean: 4.521080322399996 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2320426958634643,
            "unit": "iter/sec",
            "range": "stddev: 0.2014934179843997",
            "extra": "mean: 4.309551723999999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.29144440350927625,
            "unit": "iter/sec",
            "range": "stddev: 0.23721154252913196",
            "extra": "mean: 3.4311861472000147 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.2808866911768884,
            "unit": "iter/sec",
            "range": "stddev: 0.07736264109575541",
            "extra": "mean: 3.56015443739999 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c835ac9cf23888ce5f40b9d160962ff4273c0e83",
          "message": "Update benchmark-action/github-action-benchmark action to v1.22.2 (#1627)\n\nUpdate benchmark-action/github-action-benchmark action to v1.22.2",
          "timestamp": "2026-09-19T02:19:29Z",
          "tree_id": "65ee860c3f8715b5b7c96ef36dd391b75e275fda",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/c835ac9cf23888ce5f40b9d160962ff4273c0e83"
        },
        "date": 1789784624804,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.23875396881074532,
            "unit": "iter/sec",
            "range": "stddev: 0.6012467075494465",
            "extra": "mean: 4.1884120501999975 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.3928607240351957,
            "unit": "iter/sec",
            "range": "stddev: 0.3118177096144071",
            "extra": "mean: 2.5454313420000005 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.2997758657211168,
            "unit": "iter/sec",
            "range": "stddev: 0.6205498618703579",
            "extra": "mean: 3.3358255762000057 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.4233452505283839,
            "unit": "iter/sec",
            "range": "stddev: 0.5261604655744494",
            "extra": "mean: 2.3621382281999956 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.1529890876996092,
            "unit": "iter/sec",
            "range": "stddev: 1.8850016905488318",
            "extra": "mean: 6.5364139039999944 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.23760768846924746,
            "unit": "iter/sec",
            "range": "stddev: 0.5174638532280146",
            "extra": "mean: 4.208618022599995 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3177001610718587,
            "unit": "iter/sec",
            "range": "stddev: 0.3861893277550748",
            "extra": "mean: 3.147621948400007 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.3033034232777498,
            "unit": "iter/sec",
            "range": "stddev: 0.1833974655649079",
            "extra": "mean: 3.2970283988000064 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8b6398329d915b7299c0d936e567facaebea8903",
          "message": "Lock file maintenance (#1628)\n\nLock file maintenance",
          "timestamp": "2026-09-21T01:47:32Z",
          "tree_id": "fc969657b99d91373b9761e9efcc4b12f21a32ee",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/8b6398329d915b7299c0d936e567facaebea8903"
        },
        "date": 1789955477007,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2453452693380293,
            "unit": "iter/sec",
            "range": "stddev: 0.09555096983081698",
            "extra": "mean: 4.075888655599999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.4681352765003221,
            "unit": "iter/sec",
            "range": "stddev: 0.02442181846537954",
            "extra": "mean: 2.136134682000005 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3169839400278249,
            "unit": "iter/sec",
            "range": "stddev: 0.31124018727693603",
            "extra": "mean: 3.1547339587999943 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6552447217337095,
            "unit": "iter/sec",
            "range": "stddev: 0.022777897606466816",
            "extra": "mean: 1.526147356599995 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.2282084194989279,
            "unit": "iter/sec",
            "range": "stddev: 0.08458051229430293",
            "extra": "mean: 4.381959272999995 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.24610870812657654,
            "unit": "iter/sec",
            "range": "stddev: 0.07766878544786279",
            "extra": "mean: 4.063245090400005 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.2942673541558437,
            "unit": "iter/sec",
            "range": "stddev: 0.07858433410576479",
            "extra": "mean: 3.398270266399993 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.2909751759213366,
            "unit": "iter/sec",
            "range": "stddev: 0.21390066430951105",
            "extra": "mean: 3.4367192899999965 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5fffa144fb49dd2f9083e79b67d73f2fd130256e",
          "message": "Merge pull request #1629 from procrastinate-org/deflake-worker-tests-wall-clock\n\nSynchronise worker tests on observable state, not elapsed time",
          "timestamp": "2026-09-23T23:54:32+02:00",
          "tree_id": "5677dd0a35fb270bc76d1d4b7b92a56ecb68ac4b",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/5fffa144fb49dd2f9083e79b67d73f2fd130256e"
        },
        "date": 1790200706055,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.25089336287165526,
            "unit": "iter/sec",
            "range": "stddev: 0.18121820935504118",
            "extra": "mean: 3.9857570904 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.4811423395822768,
            "unit": "iter/sec",
            "range": "stddev: 0.021892310182787346",
            "extra": "mean: 2.0783870337999986 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.33720863759795716,
            "unit": "iter/sec",
            "range": "stddev: 0.2640178029906733",
            "extra": "mean: 2.9655230872000002 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6341227035466963,
            "unit": "iter/sec",
            "range": "stddev: 0.2331254524674805",
            "extra": "mean: 1.5769818592000007 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.2246915692667228,
            "unit": "iter/sec",
            "range": "stddev: 0.10410890815483585",
            "extra": "mean: 4.450545266399996 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.24843905389653362,
            "unit": "iter/sec",
            "range": "stddev: 0.046573100872247614",
            "extra": "mean: 4.025132056799999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3102770458772013,
            "unit": "iter/sec",
            "range": "stddev: 0.1311762640625643",
            "extra": "mean: 3.222926134199986 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.3229224342241481,
            "unit": "iter/sec",
            "range": "stddev: 0.06446969811664308",
            "extra": "mean: 3.096718883600005 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5fffa144fb49dd2f9083e79b67d73f2fd130256e",
          "message": "Merge pull request #1629 from procrastinate-org/deflake-worker-tests-wall-clock\n\nSynchronise worker tests on observable state, not elapsed time",
          "timestamp": "2026-09-23T23:54:32+02:00",
          "tree_id": "5677dd0a35fb270bc76d1d4b7b92a56ecb68ac4b",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/5fffa144fb49dd2f9083e79b67d73f2fd130256e"
        },
        "date": 1790200712977,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2305154936802223,
            "unit": "iter/sec",
            "range": "stddev: 0.19416301251174706",
            "extra": "mean: 4.338103196600002 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.4521804566624678,
            "unit": "iter/sec",
            "range": "stddev: 0.02276169307103195",
            "extra": "mean: 2.2115064577999988 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.31288235892314414,
            "unit": "iter/sec",
            "range": "stddev: 0.30442346204660187",
            "extra": "mean: 3.196089429400007 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5310176635761463,
            "unit": "iter/sec",
            "range": "stddev: 0.30148462938496184",
            "extra": "mean: 1.8831765280000012 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.22441975622445184,
            "unit": "iter/sec",
            "range": "stddev: 0.05674116702163583",
            "extra": "mean: 4.4559356842 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.23639056094422892,
            "unit": "iter/sec",
            "range": "stddev: 0.08582804443560446",
            "extra": "mean: 4.230287351599998 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.2881252986704321,
            "unit": "iter/sec",
            "range": "stddev: 0.2326351374007049",
            "extra": "mean: 3.4707122374000052 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.28338485824451504,
            "unit": "iter/sec",
            "range": "stddev: 0.11947792600272271",
            "extra": "mean: 3.528770048599995 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3277693c3b453f24d3920f69365ee0085b766e06",
          "message": "Merge pull request #1630 from procrastinate-org/serialize-coverage-data-push\n\nSerialize coverage jobs per ref",
          "timestamp": "2026-09-24T23:37:47+02:00",
          "tree_id": "31c9f993770d2976ab181e17be00bdd6d6c84dfb",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/3277693c3b453f24d3920f69365ee0085b766e06"
        },
        "date": 1790286058292,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.31668052514480377,
            "unit": "iter/sec",
            "range": "stddev: 0.1270629016969442",
            "extra": "mean: 3.1577565420000013 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5648950270507055,
            "unit": "iter/sec",
            "range": "stddev: 0.04530131369825021",
            "extra": "mean: 1.7702404024000002 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.40446100325012735,
            "unit": "iter/sec",
            "range": "stddev: 0.2782954886329433",
            "extra": "mean: 2.472426246200004 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6573784581826825,
            "unit": "iter/sec",
            "range": "stddev: 0.27871479986062997",
            "extra": "mean: 1.5211937470000039 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.2883541512942755,
            "unit": "iter/sec",
            "range": "stddev: 0.0654693522460028",
            "extra": "mean: 3.467957702400008 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.31547183443208743,
            "unit": "iter/sec",
            "range": "stddev: 0.057903805413540184",
            "extra": "mean: 3.1698550895999973 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3802823741713549,
            "unit": "iter/sec",
            "range": "stddev: 0.08276217771858582",
            "extra": "mean: 2.629624899600003 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.3752193508310936,
            "unit": "iter/sec",
            "range": "stddev: 0.16060226839697128",
            "extra": "mean: 2.6651077503999887 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "35f3ca98d979cf5afecb6df902e9a750680edea0",
          "message": "Update all dependencies (#1631)\n\nUpdate all dependencies",
          "timestamp": "2026-09-26T02:47:36Z",
          "tree_id": "60b38a12e93f0112cecf6a3cd8586cb346251f42",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/35f3ca98d979cf5afecb6df902e9a750680edea0"
        },
        "date": 1790391056814,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.30235386196257436,
            "unit": "iter/sec",
            "range": "stddev: 0.029384440882176937",
            "extra": "mean: 3.3073829237999974 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5498975560979245,
            "unit": "iter/sec",
            "range": "stddev: 0.017659246973721232",
            "extra": "mean: 1.8185205387999985 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.38966629545888887,
            "unit": "iter/sec",
            "range": "stddev: 0.27585363501709953",
            "extra": "mean: 2.566298424200005 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6281918479620794,
            "unit": "iter/sec",
            "range": "stddev: 0.25828625565230495",
            "extra": "mean: 1.5918703867999966 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.2676242456865048,
            "unit": "iter/sec",
            "range": "stddev: 0.059148829039278275",
            "extra": "mean: 3.7365822272000004 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2825919158479612,
            "unit": "iter/sec",
            "range": "stddev: 0.08307475595115289",
            "extra": "mean: 3.538671646000006 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3563241512981859,
            "unit": "iter/sec",
            "range": "stddev: 0.11823028732046169",
            "extra": "mean: 2.8064334015999974 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.3336346426047467,
            "unit": "iter/sec",
            "range": "stddev: 0.11595925181287248",
            "extra": "mean: 2.9972906656000022 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "58c4b34dec0414a7c4713dd221e06ebd4c86b525",
          "message": "Lock file maintenance (#1632)\n\nLock file maintenance",
          "timestamp": "2026-09-28T01:29:44Z",
          "tree_id": "7253281d932a68c3e2640c93563bd6d492434c84",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/58c4b34dec0414a7c4713dd221e06ebd4c86b525"
        },
        "date": 1790559169467,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.3284482463867272,
            "unit": "iter/sec",
            "range": "stddev: 0.38821798333687074",
            "extra": "mean: 3.044619695799997 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.536348714123345,
            "unit": "iter/sec",
            "range": "stddev: 0.0853583173588514",
            "extra": "mean: 1.8644586510000067 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.4671526439426956,
            "unit": "iter/sec",
            "range": "stddev: 0.24023058054019325",
            "extra": "mean: 2.14062793600001 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.7002755067035452,
            "unit": "iter/sec",
            "range": "stddev: 0.23586153805872223",
            "extra": "mean: 1.4280093911999985 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.30494980333905164,
            "unit": "iter/sec",
            "range": "stddev: 0.0985412145282676",
            "extra": "mean: 3.2792282174000036 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.318854638000043,
            "unit": "iter/sec",
            "range": "stddev: 0.05996145012264679",
            "extra": "mean: 3.1362253542000076 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.36756135886573477,
            "unit": "iter/sec",
            "range": "stddev: 0.18085745624296037",
            "extra": "mean: 2.720634190399994 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.34472647619590824,
            "unit": "iter/sec",
            "range": "stddev: 0.07306299591578634",
            "extra": "mean: 2.900850584600005 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1548b3ef261f1c5053b5ff43945b536ef5d25958",
          "message": "Lock file maintenance (#1637)\n\nLock file maintenance",
          "timestamp": "2026-10-05T02:24:43Z",
          "tree_id": "d7fee10737d665b1323ae5d81bc1d08d3969eb60",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/1548b3ef261f1c5053b5ff43945b536ef5d25958"
        },
        "date": 1791167342649,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.21073245155846693,
            "unit": "iter/sec",
            "range": "stddev: 1.3758844848709917",
            "extra": "mean: 4.7453536112 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.44621407198155044,
            "unit": "iter/sec",
            "range": "stddev: 0.3237145785333661",
            "extra": "mean: 2.241076789800002 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.28964832380742145,
            "unit": "iter/sec",
            "range": "stddev: 1.1388807250720456",
            "extra": "mean: 3.452462582399994 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.377162822791806,
            "unit": "iter/sec",
            "range": "stddev: 0.8220940432475206",
            "extra": "mean: 2.651374789800002 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.19798188940496264,
            "unit": "iter/sec",
            "range": "stddev: 0.9131352803708094",
            "extra": "mean: 5.050967050600002 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2306256329926117,
            "unit": "iter/sec",
            "range": "stddev: 1.7543494622474782",
            "extra": "mean: 4.336031459399988 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.263753935639495,
            "unit": "iter/sec",
            "range": "stddev: 1.123155493213975",
            "extra": "mean: 3.791412619400012 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.2671433041916815,
            "unit": "iter/sec",
            "range": "stddev: 0.9134172844567343",
            "extra": "mean: 3.743309243800013 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8279a61789fdf8227d6f513ad15e4b26f1b78b49",
          "message": "Update all dependencies (#1640)\n\nUpdate all dependencies",
          "timestamp": "2026-10-10T01:45:01Z",
          "tree_id": "50f31d122f1a2ccc812fb59ddc79e1b597ec38c4",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/8279a61789fdf8227d6f513ad15e4b26f1b78b49"
        },
        "date": 1791596929081,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.23107067802866318,
            "unit": "iter/sec",
            "range": "stddev: 0.11090124485486878",
            "extra": "mean: 4.3276802081999985 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.4699221300290167,
            "unit": "iter/sec",
            "range": "stddev: 0.0226336046475101",
            "extra": "mean: 2.1280121451999974 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3223006342794232,
            "unit": "iter/sec",
            "range": "stddev: 0.3003491874971891",
            "extra": "mean: 3.1026932423999996 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5545073512713644,
            "unit": "iter/sec",
            "range": "stddev: 0.29595218185308114",
            "extra": "mean: 1.8034026017999907 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.2317770075424119,
            "unit": "iter/sec",
            "range": "stddev: 0.057780772433073294",
            "extra": "mean: 4.314491806599989 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2495146978550046,
            "unit": "iter/sec",
            "range": "stddev: 0.06958720215555488",
            "extra": "mean: 4.007779936799994 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.29303409986656487,
            "unit": "iter/sec",
            "range": "stddev: 0.11669554713990762",
            "extra": "mean: 3.4125721219999887 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.28887264630152726,
            "unit": "iter/sec",
            "range": "stddev: 0.2011575646752628",
            "extra": "mean: 3.4617330951999974 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "26f6bbd224d3a5459840ede498381e6e973c5928",
          "message": "Lock file maintenance (#1642)\n\nLock file maintenance",
          "timestamp": "2026-10-12T00:58:06Z",
          "tree_id": "2b3946d435b5da623c3020aaef05a5b814caa127",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/26f6bbd224d3a5459840ede498381e6e973c5928"
        },
        "date": 1791766912309,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2476362066053822,
            "unit": "iter/sec",
            "range": "stddev: 1.5573101684201247",
            "extra": "mean: 4.0381817090000025 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5888709783296651,
            "unit": "iter/sec",
            "range": "stddev: 0.04632244778392498",
            "extra": "mean: 1.6981648557999989 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.4083077239455598,
            "unit": "iter/sec",
            "range": "stddev: 0.41522495503551915",
            "extra": "mean: 2.449133193800006 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.709280169405816,
            "unit": "iter/sec",
            "range": "stddev: 0.22372304499886345",
            "extra": "mean: 1.4098801053999979 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.2962481353729834,
            "unit": "iter/sec",
            "range": "stddev: 0.43071985462479456",
            "extra": "mean: 3.3755486722 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2069917908169376,
            "unit": "iter/sec",
            "range": "stddev: 1.466259802475231",
            "extra": "mean: 4.831109466000004 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.30938632104047553,
            "unit": "iter/sec",
            "range": "stddev: 0.6009133503250387",
            "extra": "mean: 3.232204955399999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.2111183525142336,
            "unit": "iter/sec",
            "range": "stddev: 1.2747332304167986",
            "extra": "mean: 4.736679630599997 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e7761085435cc536c93dede38630d56437efc654",
          "message": "Lock file maintenance (#1644)\n\nLock file maintenance",
          "timestamp": "2026-10-19T00:45:12Z",
          "tree_id": "377079f268de36a1c8a719008c31e91f2d0023e9",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/e7761085435cc536c93dede38630d56437efc654"
        },
        "date": 1792370874926,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.350273694267201,
            "unit": "iter/sec",
            "range": "stddev: 0.6728592480948246",
            "extra": "mean: 2.854910364000001 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.7035693612826185,
            "unit": "iter/sec",
            "range": "stddev: 0.06796649569443534",
            "extra": "mean: 1.4213239732000034 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.546951136264765,
            "unit": "iter/sec",
            "range": "stddev: 0.20766953427198298",
            "extra": "mean: 1.8283168891999992 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.8347338460238907,
            "unit": "iter/sec",
            "range": "stddev: 0.1688469363390786",
            "extra": "mean: 1.197986645399999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.3662281457612334,
            "unit": "iter/sec",
            "range": "stddev: 0.10218031553427967",
            "extra": "mean: 2.7305383586000005 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.38179304376866324,
            "unit": "iter/sec",
            "range": "stddev: 0.10691159969099844",
            "extra": "mean: 2.619220062599993 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.5100443369433647,
            "unit": "iter/sec",
            "range": "stddev: 0.12167803057267516",
            "extra": "mean: 1.9606138674000022 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.49500713037970917,
            "unit": "iter/sec",
            "range": "stddev: 0.10748153465702366",
            "extra": "mean: 2.0201729200000047 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e049c4d74cdeb7afab11a181a5a06f3ad07f1cf6",
          "message": "Lock file maintenance (#1645)\n\nLock file maintenance",
          "timestamp": "2026-10-21T17:41:04Z",
          "tree_id": "4150e5d7b62c3473f7b9004ca6126a8e40a4caa4",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/e049c4d74cdeb7afab11a181a5a06f3ad07f1cf6"
        },
        "date": 1792604845765,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.22783557557187978,
            "unit": "iter/sec",
            "range": "stddev: 1.383876710247506",
            "extra": "mean: 4.389130176399999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.25470379043990643,
            "unit": "iter/sec",
            "range": "stddev: 0.957219473502461",
            "extra": "mean: 3.926129243199995 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.15573191535635353,
            "unit": "iter/sec",
            "range": "stddev: 2.2400908577711807",
            "extra": "mean: 6.421291343599995 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.1751615401029369,
            "unit": "iter/sec",
            "range": "stddev: 1.6480855517318849",
            "extra": "mean: 5.709015799999998 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.15905726479216895,
            "unit": "iter/sec",
            "range": "stddev: 0.6098054046689311",
            "extra": "mean: 6.28704386 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.14828343095341118,
            "unit": "iter/sec",
            "range": "stddev: 1.4884376044042251",
            "extra": "mean: 6.743841800600012 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.226184008826024,
            "unit": "iter/sec",
            "range": "stddev: 0.8556175383430744",
            "extra": "mean: 4.421179044399992 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.18541589298231081,
            "unit": "iter/sec",
            "range": "stddev: 1.5694343488174516",
            "extra": "mean: 5.3932809314 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "015ab5e9abb325c1aadb5632ee3ba40fe4917968",
          "message": "Update all dependencies (#1646)\n\nUpdate all dependencies",
          "timestamp": "2026-10-24T02:10:53Z",
          "tree_id": "c6bd30bebd7ec6d5c239c763586dee0863ca68a1",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/015ab5e9abb325c1aadb5632ee3ba40fe4917968"
        },
        "date": 1792808101450,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2549964223129863,
            "unit": "iter/sec",
            "range": "stddev: 0.04805743500911276",
            "extra": "mean: 3.921623648399998 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.4885132587337118,
            "unit": "iter/sec",
            "range": "stddev: 0.01650345549346512",
            "extra": "mean: 2.047027347000011 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.33768368272686194,
            "unit": "iter/sec",
            "range": "stddev: 0.2681079437063334",
            "extra": "mean: 2.9613512619999995 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5771473661788795,
            "unit": "iter/sec",
            "range": "stddev: 0.2816307689305941",
            "extra": "mean: 1.7326597306000053 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.23093800110958296,
            "unit": "iter/sec",
            "range": "stddev: 0.10573710617104733",
            "extra": "mean: 4.3301665173999995 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2413257555145748,
            "unit": "iter/sec",
            "range": "stddev: 0.11627272794002122",
            "extra": "mean: 4.14377652259999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3013827166348132,
            "unit": "iter/sec",
            "range": "stddev: 0.18475982091818882",
            "extra": "mean: 3.31804030159999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.31851957189105506,
            "unit": "iter/sec",
            "range": "stddev: 0.07360906395685017",
            "extra": "mean: 3.1395245010000052 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "00f9ff85a8d37758a0783b1a3289c58e336a0a71",
          "message": "Merge pull request #1647 from procrastinate-org/dependabot/uv/virtualenv-21.14.13\n\nBump virtualenv from 21.14.12 to 21.14.13",
          "timestamp": "2026-10-24T10:54:32+02:00",
          "tree_id": "782edc0908709d3f19c79fcbf9fbae3f3cd1a33e",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/00f9ff85a8d37758a0783b1a3289c58e336a0a71"
        },
        "date": 1792832297698,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.24752129444346843,
            "unit": "iter/sec",
            "range": "stddev: 0.06391784224764364",
            "extra": "mean: 4.040056441399997 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.47376936304885825,
            "unit": "iter/sec",
            "range": "stddev: 0.03325443048705732",
            "extra": "mean: 2.1107316724000014 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.32866181600783617,
            "unit": "iter/sec",
            "range": "stddev: 0.2755866896711544",
            "extra": "mean: 3.0426412540000003 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5826733714661568,
            "unit": "iter/sec",
            "range": "stddev: 0.22959861516313104",
            "extra": "mean: 1.7162273907999974 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.21618573284996376,
            "unit": "iter/sec",
            "range": "stddev: 0.14349963741324687",
            "extra": "mean: 4.625652150200011 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.24757947941665973,
            "unit": "iter/sec",
            "range": "stddev: 0.11951383519585358",
            "extra": "mean: 4.0391069662 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.2982380540143534,
            "unit": "iter/sec",
            "range": "stddev: 0.07354537473522683",
            "extra": "mean: 3.3530261699999984 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.29931119345639673,
            "unit": "iter/sec",
            "range": "stddev: 0.2127974021794645",
            "extra": "mean: 3.341004352200008 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "eb01282ab00bce9aafbfa6c54bb3782b97117316",
          "message": "Lock file maintenance (#1648)\n\nLock file maintenance",
          "timestamp": "2026-10-26T01:57:24Z",
          "tree_id": "7a88e8475a5dc2cfc2c47622689d436a392f2e15",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/eb01282ab00bce9aafbfa6c54bb3782b97117316"
        },
        "date": 1792980073571,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.24120361404590845,
            "unit": "iter/sec",
            "range": "stddev: 0.050016529836795505",
            "extra": "mean: 4.145874861599998 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.46293666987469423,
            "unit": "iter/sec",
            "range": "stddev: 0.021599679419241683",
            "extra": "mean: 2.1601226800000006 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.315293102853729,
            "unit": "iter/sec",
            "range": "stddev: 0.30038722134378293",
            "extra": "mean: 3.171651999199997 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5431000781479178,
            "unit": "iter/sec",
            "range": "stddev: 0.294429094485608",
            "extra": "mean: 1.8412812670000052 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.2247736692605958,
            "unit": "iter/sec",
            "range": "stddev: 0.08301124974496896",
            "extra": "mean: 4.4489196768 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.24229938152930208,
            "unit": "iter/sec",
            "range": "stddev: 0.088634902015258",
            "extra": "mean: 4.127125681000001 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.30451391377188325,
            "unit": "iter/sec",
            "range": "stddev: 0.10914293526912247",
            "extra": "mean: 3.283922194600007 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.27962358466452764,
            "unit": "iter/sec",
            "range": "stddev: 0.19990038264909732",
            "extra": "mean: 3.576236250599993 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f3310e025d5c08a3e5016850b3b7a8fbe7c2be56",
          "message": "Update all dependencies (#1650)\n\nUpdate all dependencies",
          "timestamp": "2026-10-31T00:34:24Z",
          "tree_id": "b5dea269776b4ba2d3d4a22def0eda921b3243e5",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/f3310e025d5c08a3e5016850b3b7a8fbe7c2be56"
        },
        "date": 1793407072823,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.27610769944771074,
            "unit": "iter/sec",
            "range": "stddev: 0.013277555089782803",
            "extra": "mean: 3.6217751334000012 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5047418026697126,
            "unit": "iter/sec",
            "range": "stddev: 0.014353019975551363",
            "extra": "mean: 1.981210976999995 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3552752820246204,
            "unit": "iter/sec",
            "range": "stddev: 0.2866356492161928",
            "extra": "mean: 2.8147187564000036 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5768200452378536,
            "unit": "iter/sec",
            "range": "stddev: 0.29621073937037584",
            "extra": "mean: 1.7336429416000043 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.2544246377495832,
            "unit": "iter/sec",
            "range": "stddev: 0.05139581950114414",
            "extra": "mean: 3.9304369610000096 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.273769675805383,
            "unit": "iter/sec",
            "range": "stddev: 0.07165871716181153",
            "extra": "mean: 3.6527054980000004 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.30874312969690226,
            "unit": "iter/sec",
            "range": "stddev: 0.10962218784306203",
            "extra": "mean: 3.2389384696000034 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.32484596982814273,
            "unit": "iter/sec",
            "range": "stddev: 0.2107790622436809",
            "extra": "mean: 3.0783820422000074 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bedbe0e917c4a88214346f771fc7b1a98d944ecf",
          "message": "Lock file maintenance (#1652)\n\nLock file maintenance",
          "timestamp": "2026-11-02T01:59:43Z",
          "tree_id": "095f540dce0de28f7854f5538c889ca87eaf472c",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/bedbe0e917c4a88214346f771fc7b1a98d944ecf"
        },
        "date": 1793584931892,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.37790287140293427,
            "unit": "iter/sec",
            "range": "stddev: 0.6156896345425102",
            "extra": "mean: 2.6461825925999976 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.717860456821484,
            "unit": "iter/sec",
            "range": "stddev: 0.07353715098257713",
            "extra": "mean: 1.3930283950000018 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.588649348407248,
            "unit": "iter/sec",
            "range": "stddev: 0.18904264669940893",
            "extra": "mean: 1.6988042248 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.8696777364480952,
            "unit": "iter/sec",
            "range": "stddev: 0.15212325280405478",
            "extra": "mean: 1.1498512127999987 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.39498040651308375,
            "unit": "iter/sec",
            "range": "stddev: 0.10368875557560468",
            "extra": "mean: 2.5317711550000013 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.40087020718572064,
            "unit": "iter/sec",
            "range": "stddev: 0.21251014889268974",
            "extra": "mean: 2.494573011600002 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.5167836711942793,
            "unit": "iter/sec",
            "range": "stddev: 0.1587274932297151",
            "extra": "mean: 1.9350456597999994 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.5087670607631284,
            "unit": "iter/sec",
            "range": "stddev: 0.15082434298939096",
            "extra": "mean: 1.9655360519999932 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "42233991746b9053fefe23003a180ce65d27abaa",
          "message": "Lock file maintenance (#1653)\n\nLock file maintenance",
          "timestamp": "2026-11-09T01:11:27Z",
          "tree_id": "7d2b2289b39628033253ce1b936d5668f0bbcd70",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/42233991746b9053fefe23003a180ce65d27abaa"
        },
        "date": 1794186898155,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.26309573742726944,
            "unit": "iter/sec",
            "range": "stddev: 0.18515004053477693",
            "extra": "mean: 3.8008977635999956 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.500745423407783,
            "unit": "iter/sec",
            "range": "stddev: 0.012335310236305002",
            "extra": "mean: 1.9970227450000038 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.349789061266662,
            "unit": "iter/sec",
            "range": "stddev: 0.28409714334764125",
            "extra": "mean: 2.858865844400003 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5971136071127854,
            "unit": "iter/sec",
            "range": "stddev: 0.225960773629663",
            "extra": "mean: 1.6747231818000017 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.25505444789058396,
            "unit": "iter/sec",
            "range": "stddev: 0.01870204088867212",
            "extra": "mean: 3.9207314683999983 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2591788119088596,
            "unit": "iter/sec",
            "range": "stddev: 0.19774746971850515",
            "extra": "mean: 3.8583400881999976 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3369306802106985,
            "unit": "iter/sec",
            "range": "stddev: 0.06402940801581743",
            "extra": "mean: 2.967969551999994 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.32282937484323937,
            "unit": "iter/sec",
            "range": "stddev: 0.14073705506676912",
            "extra": "mean: 3.0976115494 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "faabc348b0dbce54dbdc20bb5cad2e0f2faccd65",
          "message": "Update dependency filelock to v4.2.1 [SECURITY] (#1654)\n\nUpdate dependency filelock to v4.2.1 [SECURITY]",
          "timestamp": "2026-11-10T01:09:36Z",
          "tree_id": "eed4819dea6c1c3b3131f8b1fe17b6f27f81fcbe",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/faabc348b0dbce54dbdc20bb5cad2e0f2faccd65"
        },
        "date": 1794273125104,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.3893365266873065,
            "unit": "iter/sec",
            "range": "stddev: 0.6778278682699489",
            "extra": "mean: 2.568472083799999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.6864894229364576,
            "unit": "iter/sec",
            "range": "stddev: 0.12793673876645126",
            "extra": "mean: 1.4566866824000015 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.5979514000864005,
            "unit": "iter/sec",
            "range": "stddev: 0.18874420977369968",
            "extra": "mean: 1.672376718000001 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.8314773806156401,
            "unit": "iter/sec",
            "range": "stddev: 0.2131107955669577",
            "extra": "mean: 1.2026785373999984 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.3897556309427967,
            "unit": "iter/sec",
            "range": "stddev: 0.12706251371625107",
            "extra": "mean: 2.5657102055999985 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.43699068164688754,
            "unit": "iter/sec",
            "range": "stddev: 0.11964278262582735",
            "extra": "mean: 2.2883783155999993 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.5494172183606786,
            "unit": "iter/sec",
            "range": "stddev: 0.034791841807446135",
            "extra": "mean: 1.8201104126000018 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.5558731466368263,
            "unit": "iter/sec",
            "range": "stddev: 0.12954286379962895",
            "extra": "mean: 1.798971592800001 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "76014d5953f557bbd3fde98127ee4a5e148cb8b0",
          "message": "Merge pull request #1643 from yash-bitla/fix-fetch-job-null-lock-plan\n\nSkip the lock subquery for NULL-lock jobs in procrastinate_fetch_job_v2",
          "timestamp": "2026-11-10T23:53:31+01:00",
          "tree_id": "c6ee70073da45ada8051990f3a34323cba954f16",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/76014d5953f557bbd3fde98127ee4a5e148cb8b0"
        },
        "date": 1794351463312,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2206181265618241,
            "unit": "iter/sec",
            "range": "stddev: 1.0425641086482924",
            "extra": "mean: 4.532719117799999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.2475592366067727,
            "unit": "iter/sec",
            "range": "stddev: 1.7554480238313621",
            "extra": "mean: 4.0394372422000036 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.37125491501579055,
            "unit": "iter/sec",
            "range": "stddev: 0.7582667284255059",
            "extra": "mean: 2.6935670331999972 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.44168621723497314,
            "unit": "iter/sec",
            "range": "stddev: 0.5133359786417543",
            "extra": "mean: 2.2640507242000014 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.22246266255724065,
            "unit": "iter/sec",
            "range": "stddev: 0.5989113632802524",
            "extra": "mean: 4.495136345599997 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.25277908383393954,
            "unit": "iter/sec",
            "range": "stddev: 0.9058542116872471",
            "extra": "mean: 3.9560235159999992 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.29512711337855035,
            "unit": "iter/sec",
            "range": "stddev: 0.406059526613926",
            "extra": "mean: 3.388370483999995 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.34309951338029276,
            "unit": "iter/sec",
            "range": "stddev: 0.6311268271903149",
            "extra": "mean: 2.9146062905999996 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1608690640fb9037c70c5fa38aeb7c3b3739e115",
          "message": "Merge pull request #1659 from jihokim-tibero/fix/sync-connection-with-open-async-pool\n\nRun sync external connections directly when the async pool is open",
          "timestamp": "2026-11-11T09:23:55+01:00",
          "tree_id": "398080fb1d44ee44d48288303dfef03b168d9451",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/1608690640fb9037c70c5fa38aeb7c3b3739e115"
        },
        "date": 1794385663751,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.25295914743569287,
            "unit": "iter/sec",
            "range": "stddev: 0.13432106928119608",
            "extra": "mean: 3.9532075046000044 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.4750748002588877,
            "unit": "iter/sec",
            "range": "stddev: 0.028775555241467115",
            "extra": "mean: 2.1049316853999813 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3395440210318349,
            "unit": "iter/sec",
            "range": "stddev: 0.21262452459072875",
            "extra": "mean: 2.9451262224000176 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5983152179390552,
            "unit": "iter/sec",
            "range": "stddev: 0.17134938193026641",
            "extra": "mean: 1.6713597950000008 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.2100456787165086,
            "unit": "iter/sec",
            "range": "stddev: 0.15471820801729025",
            "extra": "mean: 4.760869188599997 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.252781705489243,
            "unit": "iter/sec",
            "range": "stddev: 0.03957503303890364",
            "extra": "mean: 3.955982487200026 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.2853190466408168,
            "unit": "iter/sec",
            "range": "stddev: 0.06228402126307508",
            "extra": "mean: 3.5048483856000074 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.2807573978463526,
            "unit": "iter/sec",
            "range": "stddev: 0.3505094812430723",
            "extra": "mean: 3.5617939461999866 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "40d1947775aee2e9b111a01d55acb08eda4230fe",
          "message": "Merge pull request #1660 from procrastinate-org/py3.15\n\nUpgrade Python: add py3.15, remove py3.10",
          "timestamp": "2026-11-11T09:56:59+01:00",
          "tree_id": "b920a0291c06590aea2034b3e9eb7cd53ec7d795",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/40d1947775aee2e9b111a01d55acb08eda4230fe"
        },
        "date": 1794387563053,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.39673409467641274,
            "unit": "iter/sec",
            "range": "stddev: 0.6678719162375348",
            "extra": "mean: 2.5205799386000023 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.7757776778366503,
            "unit": "iter/sec",
            "range": "stddev: 0.014683305762529061",
            "extra": "mean: 1.289029097599999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.6607720193030913,
            "unit": "iter/sec",
            "range": "stddev: 0.0998717062472888",
            "extra": "mean: 1.5133812733999974 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 1.004890705387752,
            "unit": "iter/sec",
            "range": "stddev: 0.10458036857133571",
            "extra": "mean: 995.1330971999937 msec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.4151023637518355,
            "unit": "iter/sec",
            "range": "stddev: 0.1777603222076382",
            "extra": "mean: 2.4090443401999977 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.4594227864154871,
            "unit": "iter/sec",
            "range": "stddev: 0.08881096112076851",
            "extra": "mean: 2.1766443232000086 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.5745710281662091,
            "unit": "iter/sec",
            "range": "stddev: 0.1138624513586507",
            "extra": "mean: 1.7404288608000003 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.5756431228822054,
            "unit": "iter/sec",
            "range": "stddev: 0.18532612532421247",
            "extra": "mean: 1.7371874348000005 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bd28e80518204ae4e12937572392f8ce354f3d61",
          "message": "Merge pull request #1661 from procrastinate-org/publish-depends-on-acceptance\n\nMake publish depend on acceptance tests",
          "timestamp": "2026-11-11T10:06:10+01:00",
          "tree_id": "df2b65809b0160d04781eec1368008189cc99d61",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/bd28e80518204ae4e12937572392f8ce354f3d61"
        },
        "date": 1794388185731,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2585278492868494,
            "unit": "iter/sec",
            "range": "stddev: 0.16511320060609594",
            "extra": "mean: 3.868055231800001 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.4756297567685005,
            "unit": "iter/sec",
            "range": "stddev: 0.028185160267010963",
            "extra": "mean: 2.1024756878000006 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3537942959987157,
            "unit": "iter/sec",
            "range": "stddev: 0.1583342158697078",
            "extra": "mean: 2.8265011937999986 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6240156195722313,
            "unit": "iter/sec",
            "range": "stddev: 0.15247451655148933",
            "extra": "mean: 1.6025239891999974 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.23466618370438683,
            "unit": "iter/sec",
            "range": "stddev: 0.09792861451275964",
            "extra": "mean: 4.261372406599998 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.267516654495307,
            "unit": "iter/sec",
            "range": "stddev: 0.010986300950436557",
            "extra": "mean: 3.7380850246000024 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3141295988900293,
            "unit": "iter/sec",
            "range": "stddev: 0.20166379133216303",
            "extra": "mean: 3.1833994743999936 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.31000990515251975,
            "unit": "iter/sec",
            "range": "stddev: 0.08669994875034889",
            "extra": "mean: 3.225703383600006 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "51e5f9f49a907a678837be2c10b028c570826085",
          "message": "Merge pull request #1655 from Chadys/patch-1\n\nUpdate retry.md to use correct task property in example",
          "timestamp": "2026-11-11T10:17:54+01:00",
          "tree_id": "400194bf4772047cb0ad475ecd2b5d236cf3674f",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/51e5f9f49a907a678837be2c10b028c570826085"
        },
        "date": 1794388851118,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.3438048261731463,
            "unit": "iter/sec",
            "range": "stddev: 0.058470234753625",
            "extra": "mean: 2.9086269996000054 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5857903040082396,
            "unit": "iter/sec",
            "range": "stddev: 0.01719210233919604",
            "extra": "mean: 1.707095513799993 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.4606251229754494,
            "unit": "iter/sec",
            "range": "stddev: 0.14491626962364723",
            "extra": "mean: 2.1709627854000018 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.7470436747237801,
            "unit": "iter/sec",
            "range": "stddev: 0.14129343348141318",
            "extra": "mean: 1.3386098214000015 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.2926296786253901,
            "unit": "iter/sec",
            "range": "stddev: 0.1642243592059144",
            "extra": "mean: 3.4172883786000057 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.32595283932165225,
            "unit": "iter/sec",
            "range": "stddev: 0.09491262806044425",
            "extra": "mean: 3.0679284833999985 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.40299526089026316,
            "unit": "iter/sec",
            "range": "stddev: 0.08460493664293522",
            "extra": "mean: 2.4814187586000003 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.3769048569543684,
            "unit": "iter/sec",
            "range": "stddev: 0.2070279419856107",
            "extra": "mean: 2.6531894762000094 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9186f5b9b084a77dd8e5153abae3f913f261e971",
          "message": "Merge pull request #1605 from Sanjays2402/fix/side-task-monitor-early-exit\n\nKeep monitoring side tasks after one returns cleanly",
          "timestamp": "2026-11-11T10:28:54+01:00",
          "tree_id": "469bf2b5269f156da58b96e80b49273ea40c33da",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/9186f5b9b084a77dd8e5153abae3f913f261e971"
        },
        "date": 1794389529710,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.29853290494397244,
            "unit": "iter/sec",
            "range": "stddev: 0.5174176623989609",
            "extra": "mean: 3.3497144985999996 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5670783161921906,
            "unit": "iter/sec",
            "range": "stddev: 0.07174334297156039",
            "extra": "mean: 1.7634248593999957 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.4224260734933447,
            "unit": "iter/sec",
            "range": "stddev: 0.20034839161202417",
            "extra": "mean: 2.3672781174000024 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5706941524938349,
            "unit": "iter/sec",
            "range": "stddev: 0.3690237435412513",
            "extra": "mean: 1.7522520523999987 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.2885934397990556,
            "unit": "iter/sec",
            "range": "stddev: 0.3229412160134736",
            "extra": "mean: 3.4650822301999966 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.27893588641579914,
            "unit": "iter/sec",
            "range": "stddev: 0.5287015396007388",
            "extra": "mean: 3.5850532279999925 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.4408938232578076,
            "unit": "iter/sec",
            "range": "stddev: 0.11422661859941695",
            "extra": "mean: 2.268119776800006 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.3843986023139519,
            "unit": "iter/sec",
            "range": "stddev: 0.3700839368298141",
            "extra": "mean: 2.601466274799992 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "03d9ab151af56543eb2e8f75352f20ee18ed7375",
          "message": "Merge pull request #1603 from owenh000/abort-job-during-worker-shutdown\n\nFix job abortion during worker graceful shutdown",
          "timestamp": "2026-11-11T10:59:43+01:00",
          "tree_id": "bce4704b8550b274623adff11627d68cf519d2bc",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/03d9ab151af56543eb2e8f75352f20ee18ed7375"
        },
        "date": 1794391398090,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.25725397525440585,
            "unit": "iter/sec",
            "range": "stddev: 0.09296530969481076",
            "extra": "mean: 3.8872091248000005 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.4788600453289033,
            "unit": "iter/sec",
            "range": "stddev: 0.017030024625250766",
            "extra": "mean: 2.0882928316000005 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3616522253511925,
            "unit": "iter/sec",
            "range": "stddev: 0.16132831440118242",
            "extra": "mean: 2.765087368199994 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6003168310869298,
            "unit": "iter/sec",
            "range": "stddev: 0.17264349170058596",
            "extra": "mean: 1.665787044800004 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.2453628076715956,
            "unit": "iter/sec",
            "range": "stddev: 0.0462276864771044",
            "extra": "mean: 4.075597314400005 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.25332330859976576,
            "unit": "iter/sec",
            "range": "stddev: 0.10121578516952953",
            "extra": "mean: 3.9475246297999944 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.32279402556954123,
            "unit": "iter/sec",
            "range": "stddev: 0.16128285066571932",
            "extra": "mean: 3.097950769799996 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.305539251874137,
            "unit": "iter/sec",
            "range": "stddev: 0.14313623145824206",
            "extra": "mean: 3.272901906599998 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "641fffa6afc99660c98e33692ca4fe462b6771e0",
          "message": "Merge pull request #1662 from procrastinate-org/bound-worker-stop-waits\n\nMake worker-stop deadlines in tests actually fail",
          "timestamp": "2026-11-11T11:24:30+01:00",
          "tree_id": "9cb700da601e66a3c3a521e257cc66268779cdb5",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/641fffa6afc99660c98e33692ca4fe462b6771e0"
        },
        "date": 1794392875439,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2794062719475565,
            "unit": "iter/sec",
            "range": "stddev: 0.6551117880793484",
            "extra": "mean: 3.5790177258 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.3038172695980575,
            "unit": "iter/sec",
            "range": "stddev: 2.1094493845006763",
            "extra": "mean: 3.2914521328000035 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.34886120245869034,
            "unit": "iter/sec",
            "range": "stddev: 0.1961161749917397",
            "extra": "mean: 2.866469509799998 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6434986236437703,
            "unit": "iter/sec",
            "range": "stddev: 0.2722265492308804",
            "extra": "mean: 1.5540048777999913 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.29922480814600116,
            "unit": "iter/sec",
            "range": "stddev: 0.35835325060237616",
            "extra": "mean: 3.3419688902000018 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.3258419965697655,
            "unit": "iter/sec",
            "range": "stddev: 0.258625699473077",
            "extra": "mean: 3.0689721108000017 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.42714360693500253,
            "unit": "iter/sec",
            "range": "stddev: 0.18945979778944402",
            "extra": "mean: 2.341133014199994 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.41871305077570037,
            "unit": "iter/sec",
            "range": "stddev: 0.3647213689896861",
            "extra": "mean: 2.3882704351999964 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b182c6c9f01bd690b67fa45a0120935854f4fa67",
          "message": "Merge pull request #1663 from procrastinate-org/inmemory-retry-abort\n\nAlign InMemoryConnector job transitions with the SQL",
          "timestamp": "2026-11-11T11:52:00+01:00",
          "tree_id": "9215ce2e8ccc3fb44b1da7283e3b993ba330ed18",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/b182c6c9f01bd690b67fa45a0120935854f4fa67"
        },
        "date": 1794394535669,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.26342978365292524,
            "unit": "iter/sec",
            "range": "stddev: 0.19444314921474806",
            "extra": "mean: 3.7960779761999985 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.49791260844032514,
            "unit": "iter/sec",
            "range": "stddev: 0.008137784699470465",
            "extra": "mean: 2.0083845699999983 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.36752632753291864,
            "unit": "iter/sec",
            "range": "stddev: 0.15338301432737977",
            "extra": "mean: 2.7208935118 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6177800580539441,
            "unit": "iter/sec",
            "range": "stddev: 0.18130335036740636",
            "extra": "mean: 1.6186990611999987 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.24241372035239975,
            "unit": "iter/sec",
            "range": "stddev: 0.07543350966272591",
            "extra": "mean: 4.125179047399991 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2532924843768372,
            "unit": "iter/sec",
            "range": "stddev: 0.13339247516853261",
            "extra": "mean: 3.948005020599999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.32155295095574493,
            "unit": "iter/sec",
            "range": "stddev: 0.16590541843281634",
            "extra": "mean: 3.1099077057999978 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.3031440174220116,
            "unit": "iter/sec",
            "range": "stddev: 0.2045180426532859",
            "extra": "mean: 3.2987621147999904 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1c0abd4b8001ac65addc0ca0cefcf793920e164d",
          "message": "Update dependency soupsieve to v4 [SECURITY] (#1666)\n\nUpdate dependency soupsieve to v4 [SECURITY]",
          "timestamp": "2026-11-13T06:40:10Z",
          "tree_id": "b8ba52760f7ec50096f8d9aec23fe7e5d0acb3a7",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/1c0abd4b8001ac65addc0ca0cefcf793920e164d"
        },
        "date": 1794552161596,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.339485941130837,
            "unit": "iter/sec",
            "range": "stddev: 0.651778580149042",
            "extra": "mean: 2.9456300802 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.6784592558350563,
            "unit": "iter/sec",
            "range": "stddev: 0.07186548621440733",
            "extra": "mean: 1.4739278614 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.5648691229264806,
            "unit": "iter/sec",
            "range": "stddev: 0.12640158610298352",
            "extra": "mean: 1.7703215831999954 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.9203454521808692,
            "unit": "iter/sec",
            "range": "stddev: 0.1612137074551509",
            "extra": "mean: 1.0865485320000006 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.3943895410667053,
            "unit": "iter/sec",
            "range": "stddev: 0.12154435197190691",
            "extra": "mean: 2.535564197000002 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.39712298597777096,
            "unit": "iter/sec",
            "range": "stddev: 0.3445363853453365",
            "extra": "mean: 2.5181116059999993 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.5723847936707844,
            "unit": "iter/sec",
            "range": "stddev: 0.06781332169458804",
            "extra": "mean: 1.7470764615999996 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.5416674134229053,
            "unit": "iter/sec",
            "range": "stddev: 0.13736478041328135",
            "extra": "mean: 1.8461513009999977 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "131997d121abf5f7e39dd40150bc6820984ba4de",
          "message": "Merge pull request #1585 from sebdiem/heartbeat\n\nKeep heartbeat alive during graceful shutdown",
          "timestamp": "2026-11-14T00:24:57+01:00",
          "tree_id": "e0353b4bbdd60dc3f3ab7e16523d776a854de19b",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/131997d121abf5f7e39dd40150bc6820984ba4de"
        },
        "date": 1794612515535,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2642284011403907,
            "unit": "iter/sec",
            "range": "stddev: 0.23320535353189642",
            "extra": "mean: 3.7846045152000016 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.4787876550831967,
            "unit": "iter/sec",
            "range": "stddev: 0.11206241682303748",
            "extra": "mean: 2.0886085708000026 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3855195165809106,
            "unit": "iter/sec",
            "range": "stddev: 0.2459332294816018",
            "extra": "mean: 2.5939024018000025 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6551499072566431,
            "unit": "iter/sec",
            "range": "stddev: 0.17617432869206123",
            "extra": "mean: 1.5263682234000044 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.2157733481512637,
            "unit": "iter/sec",
            "range": "stddev: 0.11927904856839756",
            "extra": "mean: 4.634492668200011 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2546923956333175,
            "unit": "iter/sec",
            "range": "stddev: 0.09565200759240218",
            "extra": "mean: 3.9263048961999916 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3054891420887791,
            "unit": "iter/sec",
            "range": "stddev: 0.19699786665413188",
            "extra": "mean: 3.273438764999992 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.32618858121950406,
            "unit": "iter/sec",
            "range": "stddev: 0.1613492369995129",
            "extra": "mean: 3.065711240600001 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8b55e9a007370e8664c05b8338a48b7f560f289a",
          "message": "Merge pull request #1606 from al1ve1t/add-lock-mode\n\nAdd lock mode",
          "timestamp": "2026-11-14T00:29:24+01:00",
          "tree_id": "f0c3eb98208ab5cfbc82ff3ad4c69d0988ca5ec3",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/8b55e9a007370e8664c05b8338a48b7f560f289a"
        },
        "date": 1794612701482,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.41379605806628056,
            "unit": "iter/sec",
            "range": "stddev: 0.7113339801317816",
            "extra": "mean: 2.416649411000003 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.8125609719649847,
            "unit": "iter/sec",
            "range": "stddev: 0.013463877361905721",
            "extra": "mean: 1.2306768777999992 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.6929466689959402,
            "unit": "iter/sec",
            "range": "stddev: 0.10119760574788908",
            "extra": "mean: 1.44311250020001 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 1.003390815374319,
            "unit": "iter/sec",
            "range": "stddev: 0.11028141876782399",
            "extra": "mean: 996.6206433999957 msec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.452673366103501,
            "unit": "iter/sec",
            "range": "stddev: 0.03944114349510449",
            "extra": "mean: 2.209098380600011 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.4610710417896024,
            "unit": "iter/sec",
            "range": "stddev: 0.17692893800460285",
            "extra": "mean: 2.1688631671999987 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.599647436186542,
            "unit": "iter/sec",
            "range": "stddev: 0.07832742712416832",
            "extra": "mean: 1.6676465864000023 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.5968727566966439,
            "unit": "iter/sec",
            "range": "stddev: 0.07663078503756535",
            "extra": "mean: 1.675398967000001 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d105fc99112986625145e2da886a52ced3e65bea",
          "message": "Merge pull request #1657 from jihokim-tibero/fix/retry-job-queueing-lock-conflict\n\nFail a doing job on retry when a queueing lock sibling is waiting",
          "timestamp": "2026-11-14T01:07:08+01:00",
          "tree_id": "7a8e5584a2c39c0a04da5d664c1730ba2e8429b9",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/d105fc99112986625145e2da886a52ced3e65bea"
        },
        "date": 1794614971320,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.4011026235714688,
            "unit": "iter/sec",
            "range": "stddev: 0.4387621800120781",
            "extra": "mean: 2.493127546999999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.7583125164376677,
            "unit": "iter/sec",
            "range": "stddev: 0.0390676012253113",
            "extra": "mean: 1.3187175185999962 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.6536365714287367,
            "unit": "iter/sec",
            "range": "stddev: 0.07911790564935203",
            "extra": "mean: 1.5299021562000008 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.962471264070549,
            "unit": "iter/sec",
            "range": "stddev: 0.12625807990186896",
            "extra": "mean: 1.0389920585999959 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.42471826609847,
            "unit": "iter/sec",
            "range": "stddev: 0.0533738463010321",
            "extra": "mean: 2.3545019835999996 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.42204708536384233,
            "unit": "iter/sec",
            "range": "stddev: 0.18385917684410072",
            "extra": "mean: 2.369403876199999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.5695521796896514,
            "unit": "iter/sec",
            "range": "stddev: 0.06826458307829017",
            "extra": "mean: 1.7557653813999963 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.5830261164763684,
            "unit": "iter/sec",
            "range": "stddev: 0.22771771764157614",
            "extra": "mean: 1.71518903139999 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a764a10ec895b97b333c348dbab08c16cc6a2f98",
          "message": "Update ewjoachim/python-coverage-comment-action action to v4.6 (#1667)\n\nUpdate ewjoachim/python-coverage-comment-action action to v4.6",
          "timestamp": "2026-11-14T00:10:33Z",
          "tree_id": "a67ef6e1c629bf2445baa7163896628c3be726a6",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/a764a10ec895b97b333c348dbab08c16cc6a2f98"
        },
        "date": 1794615218010,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.335122538828113,
            "unit": "iter/sec",
            "range": "stddev: 0.029723655532447237",
            "extra": "mean: 2.983983122999996 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.4817999487815233,
            "unit": "iter/sec",
            "range": "stddev: 0.032019874111822964",
            "extra": "mean: 2.0755502414000033 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.44497083988524755,
            "unit": "iter/sec",
            "range": "stddev: 0.16124303727824776",
            "extra": "mean: 2.247338275600009 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.7065342965411167,
            "unit": "iter/sec",
            "range": "stddev: 0.14077184533816767",
            "extra": "mean: 1.4153594594000083 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.2993882789826258,
            "unit": "iter/sec",
            "range": "stddev: 0.03765159422100045",
            "extra": "mean: 3.3401441211999896 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.31216826313760765,
            "unit": "iter/sec",
            "range": "stddev: 0.17360659877803164",
            "extra": "mean: 3.203400595400012 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3665343244077747,
            "unit": "iter/sec",
            "range": "stddev: 0.1583116580721727",
            "extra": "mean: 2.7282574465999687 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.37928891717748714,
            "unit": "iter/sec",
            "range": "stddev: 0.14656350660964135",
            "extra": "mean: 2.636512575799975 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c0e48a3e70c9058f216ae4c3566d16acf0b4411d",
          "message": "Merge pull request #1669 from procrastinate-org/queueing-lock-locale\n\nDon't depend on parsing Postgres error messages for queueing locks",
          "timestamp": "2026-11-14T11:34:24+01:00",
          "tree_id": "03b660f46ab0d4d3e791a1b373bb652e0a23378c",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/c0e48a3e70c9058f216ae4c3566d16acf0b4411d"
        },
        "date": 1794652680135,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.26286163567259835,
            "unit": "iter/sec",
            "range": "stddev: 0.030592220933609506",
            "extra": "mean: 3.8042828023999986 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.4852032534696694,
            "unit": "iter/sec",
            "range": "stddev: 0.011983434287739873",
            "extra": "mean: 2.060991950999997 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3546959685092349,
            "unit": "iter/sec",
            "range": "stddev: 0.17240798529209211",
            "extra": "mean: 2.8193159460000006 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5961604373357422,
            "unit": "iter/sec",
            "range": "stddev: 0.19440185360953982",
            "extra": "mean: 1.6774008092000003 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.23134347118817808,
            "unit": "iter/sec",
            "range": "stddev: 0.1272550378343499",
            "extra": "mean: 4.322577139800006 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.248244673617587,
            "unit": "iter/sec",
            "range": "stddev: 0.09625551905314159",
            "extra": "mean: 4.02828381139999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3163660119044806,
            "unit": "iter/sec",
            "range": "stddev: 0.1578214161235714",
            "extra": "mean: 3.1608958054000027 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.29720608489442973,
            "unit": "iter/sec",
            "range": "stddev: 0.10782952679917629",
            "extra": "mean: 3.3646686620000024 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "00114a21c7f714843447fe167e9f013f2689e32a",
          "message": "Merge pull request #1668 from procrastinate-org/stuck-fetch-stop\n\nGive up on a stuck fetch when the worker is asked to stop",
          "timestamp": "2026-11-14T16:53:42+01:00",
          "tree_id": "fa620c7e0e68e6ecb9795d0b2bbb4fbd7bb79032",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/00114a21c7f714843447fe167e9f013f2689e32a"
        },
        "date": 1794671816102,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.27811876253629975,
            "unit": "iter/sec",
            "range": "stddev: 0.8091534789159716",
            "extra": "mean: 3.5955862556000016 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5297506574945196,
            "unit": "iter/sec",
            "range": "stddev: 0.05629822628434427",
            "extra": "mean: 1.8876805263999983 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.38866108702529956,
            "unit": "iter/sec",
            "range": "stddev: 0.6315909179338511",
            "extra": "mean: 2.5729357360000025 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5819000899224878,
            "unit": "iter/sec",
            "range": "stddev: 0.2334241632408958",
            "extra": "mean: 1.7185080691999985 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.28069429147130276,
            "unit": "iter/sec",
            "range": "stddev: 0.20311126218703535",
            "extra": "mean: 3.562594717400003 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2918341350941263,
            "unit": "iter/sec",
            "range": "stddev: 0.46125866116501135",
            "extra": "mean: 3.4266039497999996 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.4241599272650829,
            "unit": "iter/sec",
            "range": "stddev: 0.22104420120612453",
            "extra": "mean: 2.3576013095999997 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.39896715201756655,
            "unit": "iter/sec",
            "range": "stddev: 0.20149769575620533",
            "extra": "mean: 2.506472011400001 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e5fbbf1fb4164737cea6c8d7bae4bbe1e7ae482f",
          "message": "Merge pull request #1670 from procrastinate-org/listener-cancel\n\nStop listening when cancelled, even if the driver swallowed it",
          "timestamp": "2026-11-14T17:40:21+01:00",
          "tree_id": "892a0fc9243f6844ae842990f504691424c9bd21",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/e5fbbf1fb4164737cea6c8d7bae4bbe1e7ae482f"
        },
        "date": 1794674641460,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.25471652674230205,
            "unit": "iter/sec",
            "range": "stddev: 0.14591562905193153",
            "extra": "mean: 3.9259329294000027 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.465990678978202,
            "unit": "iter/sec",
            "range": "stddev: 0.026097489863827927",
            "extra": "mean: 2.1459656707999897 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.35007208695266845,
            "unit": "iter/sec",
            "range": "stddev: 0.16103170663551442",
            "extra": "mean: 2.8565545133999932 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5716782802400416,
            "unit": "iter/sec",
            "range": "stddev: 0.16953408728253747",
            "extra": "mean: 1.7492356008 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.22473075516564558,
            "unit": "iter/sec",
            "range": "stddev: 0.10093343621175253",
            "extra": "mean: 4.449769232800003 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2415938263901389,
            "unit": "iter/sec",
            "range": "stddev: 0.07003686564868619",
            "extra": "mean: 4.139178616200008 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.29664616836382807,
            "unit": "iter/sec",
            "range": "stddev: 0.19090374201552263",
            "extra": "mean: 3.371019438799993 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.3128862956979481,
            "unit": "iter/sec",
            "range": "stddev: 0.14320579177482834",
            "extra": "mean: 3.196049215800019 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0e222981fb888cfecb1b171baa35d1259a629a1a",
          "message": "Merge pull request #1658 from jihokim-tibero/perf/delete-old-jobs-query\n\nFilter jobs before looking at events in delete_old_jobs",
          "timestamp": "2026-11-14T17:56:26+01:00",
          "tree_id": "61e04a7384e1e4e0417dc1115115a123d7c9d43f",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/0e222981fb888cfecb1b171baa35d1259a629a1a"
        },
        "date": 1794675579657,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.30819176267496323,
            "unit": "iter/sec",
            "range": "stddev: 0.11710043269329083",
            "extra": "mean: 3.2447330562000047 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5403871369006213,
            "unit": "iter/sec",
            "range": "stddev: 0.013352891944882197",
            "extra": "mean: 1.8505251730000054 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.4086387249689805,
            "unit": "iter/sec",
            "range": "stddev: 0.14594030401379798",
            "extra": "mean: 2.447149374000003 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.669744828274611,
            "unit": "iter/sec",
            "range": "stddev: 0.10975029528392632",
            "extra": "mean: 1.4931059677999883 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.2736777241545302,
            "unit": "iter/sec",
            "range": "stddev: 0.13701473882496668",
            "extra": "mean: 3.6539327527999945 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.28386947496503734,
            "unit": "iter/sec",
            "range": "stddev: 0.11688159440682858",
            "extra": "mean: 3.522745797599987 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3646356518301997,
            "unit": "iter/sec",
            "range": "stddev: 0.23639127138023275",
            "extra": "mean: 2.742463593399998 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.3486791980339093,
            "unit": "iter/sec",
            "range": "stddev: 0.22143639219813502",
            "extra": "mean: 2.8679657565999945 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ad8f87aa54d7890df7e7ba902cbc6eab7f71bdf7",
          "message": "Merge pull request #1474 from dreackm/tzinfo-support\n\nadded timezone support for cron schedules in periodic tasks",
          "timestamp": "2026-11-14T18:56:32+01:00",
          "tree_id": "5baa977d1f905df7be80ab15dc6acc265df6651e",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/ad8f87aa54d7890df7e7ba902cbc6eab7f71bdf7"
        },
        "date": 1794679208779,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.26519703960663515,
            "unit": "iter/sec",
            "range": "stddev: 0.1256925232250924",
            "extra": "mean: 3.770781157599997 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.4794029963497843,
            "unit": "iter/sec",
            "range": "stddev: 0.017945418256094036",
            "extra": "mean: 2.085927721800002 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3612222927761772,
            "unit": "iter/sec",
            "range": "stddev: 0.17962323784208054",
            "extra": "mean: 2.768378419599995 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.591131441776562,
            "unit": "iter/sec",
            "range": "stddev: 0.16169296498164157",
            "extra": "mean: 1.6916711399999997 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.23577860456652536,
            "unit": "iter/sec",
            "range": "stddev: 0.17728525321762453",
            "extra": "mean: 4.2412669369999945 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2551133227214319,
            "unit": "iter/sec",
            "range": "stddev: 0.12828131096808648",
            "extra": "mean: 3.9198266454000077 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.32675100901731036,
            "unit": "iter/sec",
            "range": "stddev: 0.15596998245141355",
            "extra": "mean: 3.060434313600001 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.3050829051799637,
            "unit": "iter/sec",
            "range": "stddev: 0.15380349889645206",
            "extra": "mean: 3.2777975528000014 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "606cc3d9a7aa4dbc4877a11bc6a9f0ddcb36373c",
          "message": "Merge pull request #1665 from procrastinate-org/dependabot/uv/soupsieve-4.0\n\nBump soupsieve from 2.10 to 4.0",
          "timestamp": "2026-11-15T00:12:19+01:00",
          "tree_id": "0eb52c6cd91cbc7f6c1ec391ed82050ff7c1a34f",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/606cc3d9a7aa4dbc4877a11bc6a9f0ddcb36373c"
        },
        "date": 1794698080755,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.4938098324751415,
            "unit": "iter/sec",
            "range": "stddev: 0.07764776573650695",
            "extra": "mean: 2.025071058200001 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.7628458748345719,
            "unit": "iter/sec",
            "range": "stddev: 0.08688059420215449",
            "extra": "mean: 1.3108807859999985 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.6454749939180994,
            "unit": "iter/sec",
            "range": "stddev: 0.10578519589699523",
            "extra": "mean: 1.5492466933999993 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.9715025064221611,
            "unit": "iter/sec",
            "range": "stddev: 0.14529668882721367",
            "extra": "mean: 1.0293334225999984 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.4218895977281403,
            "unit": "iter/sec",
            "range": "stddev: 0.07684057677252887",
            "extra": "mean: 2.3702883536000003 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.4294897779719181,
            "unit": "iter/sec",
            "range": "stddev: 0.19653736150762885",
            "extra": "mean: 2.3283441219999985 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.5152475477108012,
            "unit": "iter/sec",
            "range": "stddev: 0.21359173229027265",
            "extra": "mean: 1.9408146714000112 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.5387538292810629,
            "unit": "iter/sec",
            "range": "stddev: 0.139810699621242",
            "extra": "mean: 1.8561352989999989 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "73cffd719970d52ddae80c5dbc94a5902f84d320",
          "message": "Merge pull request #1673 from fedshaft/fix-parse-datetime-offset-fallback\n\nKeep the timezone offset of --at datetimes that are not strict ISO-8601",
          "timestamp": "2026-11-15T13:03:11+01:00",
          "tree_id": "132bfce0b16d8edef645c7f9feb9316e2e71f8d8",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/73cffd719970d52ddae80c5dbc94a5902f84d320"
        },
        "date": 1794744393739,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2973926885549057,
            "unit": "iter/sec",
            "range": "stddev: 0.09796762793186796",
            "extra": "mean: 3.3625574484000014 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5094175424026623,
            "unit": "iter/sec",
            "range": "stddev: 0.028080040045676834",
            "extra": "mean: 1.9630262343999987 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.4015247529234851,
            "unit": "iter/sec",
            "range": "stddev: 0.1575850716343997",
            "extra": "mean: 2.490506482400005 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6442726364294297,
            "unit": "iter/sec",
            "range": "stddev: 0.10128810950250877",
            "extra": "mean: 1.5521379358000018 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.2727804093838902,
            "unit": "iter/sec",
            "range": "stddev: 0.09482563486070861",
            "extra": "mean: 3.6659524129999994 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.26895267083057356,
            "unit": "iter/sec",
            "range": "stddev: 0.048143195631330384",
            "extra": "mean: 3.718126304200001 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3321056494050848,
            "unit": "iter/sec",
            "range": "stddev: 0.2523201246379451",
            "extra": "mean: 3.011090000400003 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.34678488972671107,
            "unit": "iter/sec",
            "range": "stddev: 0.16667914290054753",
            "extra": "mean: 2.883631985200003 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7b3b487d00e282b5c85c6a9e1b738df357a6cde4",
          "message": "Merge pull request #1672 from procrastinate-org/list-jobs-ids\n\nLet list_jobs filter on several job ids",
          "timestamp": "2026-11-15T13:07:51+01:00",
          "tree_id": "2ea28fa8d2cccc192d6c6ae8db67c408e10cc107",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/7b3b487d00e282b5c85c6a9e1b738df357a6cde4"
        },
        "date": 1794744699334,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2437548517041856,
            "unit": "iter/sec",
            "range": "stddev: 0.25002462165238365",
            "extra": "mean: 4.1024824450000015 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.45749022123824734,
            "unit": "iter/sec",
            "range": "stddev: 0.03529728931947763",
            "extra": "mean: 2.1858390706000024 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3433639614692003,
            "unit": "iter/sec",
            "range": "stddev: 0.18867798356688623",
            "extra": "mean: 2.9123615528000015 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6356803836480218,
            "unit": "iter/sec",
            "range": "stddev: 0.039812294348061474",
            "extra": "mean: 1.5731176008000005 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.21988550199276044,
            "unit": "iter/sec",
            "range": "stddev: 0.1192860520104761",
            "extra": "mean: 4.547821438600005 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2422815530852538,
            "unit": "iter/sec",
            "range": "stddev: 0.1153235361205694",
            "extra": "mean: 4.127429378200003 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.28301186808519796,
            "unit": "iter/sec",
            "range": "stddev: 0.15932362924771307",
            "extra": "mean: 3.5334207246000005 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.28533229211897276,
            "unit": "iter/sec",
            "range": "stddev: 0.21758943675641643",
            "extra": "mean: 3.504685686199997 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b5dec3e9f47560c3e0b6d7b0569477e880d85a4f",
          "message": "Merge pull request #1584 from sebdiem/alembic\n\nInclude alembic migrations",
          "timestamp": "2026-11-15T13:48:22+01:00",
          "tree_id": "12a02a43f313b469285d546bfd976a03ed213a03",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/b5dec3e9f47560c3e0b6d7b0569477e880d85a4f"
        },
        "date": 1794747049955,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.49604390329028636,
            "unit": "iter/sec",
            "range": "stddev: 0.04352000378004835",
            "extra": "mean: 2.0159505910000006 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.722904582693363,
            "unit": "iter/sec",
            "range": "stddev: 0.1448460888155598",
            "extra": "mean: 1.3833084253999999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.6391959216392604,
            "unit": "iter/sec",
            "range": "stddev: 0.13528153461591452",
            "extra": "mean: 1.564465551400005 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.9510948887564891,
            "unit": "iter/sec",
            "range": "stddev: 0.17766530797238614",
            "extra": "mean: 1.0514198024000023 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.4059699152735159,
            "unit": "iter/sec",
            "range": "stddev: 0.04557203847174885",
            "extra": "mean: 2.4632367138000006 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.41372686303834605,
            "unit": "iter/sec",
            "range": "stddev: 0.17719336075913392",
            "extra": "mean: 2.417053591000001 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.4945470628110664,
            "unit": "iter/sec",
            "range": "stddev: 0.1460136425473495",
            "extra": "mean: 2.0220522477999907 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.49742431055645153,
            "unit": "iter/sec",
            "range": "stddev: 0.17049347704428788",
            "extra": "mean: 2.010356105999995 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b47831621c17d420af17fbe12751c2a110888b79",
          "message": "Lock file maintenance (#1675)\n\nLock file maintenance",
          "timestamp": "2026-11-16T03:38:44Z",
          "tree_id": "a88481e37afa99d87682ef8382687a2a124db2bf",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/b47831621c17d420af17fbe12751c2a110888b79"
        },
        "date": 1794810507577,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2591766494456815,
            "unit": "iter/sec",
            "range": "stddev: 1.1746373487088855",
            "extra": "mean: 3.8583722805999967 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.3075249851268142,
            "unit": "iter/sec",
            "range": "stddev: 2.2324395741454426",
            "extra": "mean: 3.2517683061999976 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.23382106680086148,
            "unit": "iter/sec",
            "range": "stddev: 1.4197856259699335",
            "extra": "mean: 4.276774602400008 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5919265588630336,
            "unit": "iter/sec",
            "range": "stddev: 0.26796086625899435",
            "extra": "mean: 1.6893987691999997 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.22876722318517775,
            "unit": "iter/sec",
            "range": "stddev: 0.3689799970302998",
            "extra": "mean: 4.371255576200008 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2634185742709137,
            "unit": "iter/sec",
            "range": "stddev: 0.527240994002809",
            "extra": "mean: 3.796239512599999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.26065283791756866,
            "unit": "iter/sec",
            "range": "stddev: 0.9671214042616852",
            "extra": "mean: 3.836520668600008 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.31119168908715816,
            "unit": "iter/sec",
            "range": "stddev: 0.357567302124346",
            "extra": "mean: 3.213453427799999 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5fa89bc9dd3928838a81a897c89d43a06ce468da",
          "message": "Merge pull request #1676 from loispostula/wake-worker-when-lock-released\n\nWake the worker when a locked job completes",
          "timestamp": "2026-11-19T01:07:42+01:00",
          "tree_id": "fff231cfcc627b8ac3f3659e96f86e743d990e2f",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/5fa89bc9dd3928838a81a897c89d43a06ce468da"
        },
        "date": 1795046994480,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.47768650155464215,
            "unit": "iter/sec",
            "range": "stddev: 0.45896321517263833",
            "extra": "mean: 2.0934231902000078 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.7767632878118652,
            "unit": "iter/sec",
            "range": "stddev: 0.06406905699663798",
            "extra": "mean: 1.2873934900000108 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.6670357024792318,
            "unit": "iter/sec",
            "range": "stddev: 0.1459157146823339",
            "extra": "mean: 1.4991701288000172 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.9994007662963301,
            "unit": "iter/sec",
            "range": "stddev: 0.14822577103223988",
            "extra": "mean: 1.000599593000004 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.46454436834274226,
            "unit": "iter/sec",
            "range": "stddev: 0.06344204477736057",
            "extra": "mean: 2.1526469120000113 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.4951739108259548,
            "unit": "iter/sec",
            "range": "stddev: 0.049839165622169807",
            "extra": "mean: 2.0194925018000047 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.6155576347336166,
            "unit": "iter/sec",
            "range": "stddev: 0.05575348591170277",
            "extra": "mean: 1.6245432491999736 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.5694653263092809,
            "unit": "iter/sec",
            "range": "stddev: 0.1501922645448338",
            "extra": "mean: 1.7560331661999953 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4dd1d8759f4706dbdcb6ad3c78a28406577470ab",
          "message": "Merge pull request #1671 from procrastinate-org/renovate/pypi-soupsieve-vulnerability\n\nUpdate dependency soupsieve to v4 [SECURITY]",
          "timestamp": "2026-11-19T01:08:00+01:00",
          "tree_id": "b84f69ed004eec4e6193fc76f0242a99c3f2ef4f",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/4dd1d8759f4706dbdcb6ad3c78a28406577470ab"
        },
        "date": 1795047071029,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.24224745400256237,
            "unit": "iter/sec",
            "range": "stddev: 1.5521922696817363",
            "extra": "mean: 4.128010360800005 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.4571485569651078,
            "unit": "iter/sec",
            "range": "stddev: 0.41998329019723457",
            "extra": "mean: 2.187472725799998 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.4446664491692202,
            "unit": "iter/sec",
            "range": "stddev: 0.17807415724675912",
            "extra": "mean: 2.248876662199996 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.7420020398885632,
            "unit": "iter/sec",
            "range": "stddev: 0.22681314250622547",
            "extra": "mean: 1.3477051897999957 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.28598777943938125,
            "unit": "iter/sec",
            "range": "stddev: 0.7164786082573671",
            "extra": "mean: 3.4966529057999933 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.32963070642937525,
            "unit": "iter/sec",
            "range": "stddev: 0.2556604499829794",
            "extra": "mean: 3.0336979549999965 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3741416688392849,
            "unit": "iter/sec",
            "range": "stddev: 0.23953482851064783",
            "extra": "mean: 2.6727843576 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.4249576456847098,
            "unit": "iter/sec",
            "range": "stddev: 0.10812165060278937",
            "extra": "mean: 2.353175687399994 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0a47a4c1a6b56161cabef6d44cbe15d401f2fb58",
          "message": "Merge pull request #1677 from vipierozan99/lock-id-index\n\n Add a (lock) index for the fetch_job_v2 lock check",
          "timestamp": "2026-11-19T01:15:12+01:00",
          "tree_id": "1f98441acd90f51ac3cf70d10d81335ce3d91498",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/0a47a4c1a6b56161cabef6d44cbe15d401f2fb58"
        },
        "date": 1795047529269,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.25967075417534197,
            "unit": "iter/sec",
            "range": "stddev: 0.0984583993696856",
            "extra": "mean: 3.8510305219999963 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.4676340676971593,
            "unit": "iter/sec",
            "range": "stddev: 0.03237770982774287",
            "extra": "mean: 2.1384241847999874 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.349400981046231,
            "unit": "iter/sec",
            "range": "stddev: 0.19354545562241554",
            "extra": "mean: 2.8620411911999897 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6079822442647471,
            "unit": "iter/sec",
            "range": "stddev: 0.18110771198609885",
            "extra": "mean: 1.6447848755999985 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.2265470236825534,
            "unit": "iter/sec",
            "range": "stddev: 0.10570045457221261",
            "extra": "mean: 4.414094626999997 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.25220582139501724,
            "unit": "iter/sec",
            "range": "stddev: 0.07247764732773951",
            "extra": "mean: 3.965015535599991 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.31628368688082237,
            "unit": "iter/sec",
            "range": "stddev: 0.04139013414590951",
            "extra": "mean: 3.1617185503999963 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.2916611938072069,
            "unit": "iter/sec",
            "range": "stddev: 0.1562899394541747",
            "extra": "mean: 3.4286357638000253 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8171345e2e2befd1e725b460fe7e0146aef4e705",
          "message": "Merge pull request #1678 from procrastinate-org/release-notes-exclude-bots\n\nExclude bots from release notes",
          "timestamp": "2026-11-19T01:32:04+01:00",
          "tree_id": "d493564d2c34a1d09b7ecada80736101040c8f01",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/8171345e2e2befd1e725b460fe7e0146aef4e705"
        },
        "date": 1795048536160,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2707333225646374,
            "unit": "iter/sec",
            "range": "stddev: 0.01941922531083732",
            "extra": "mean: 3.6936716564000007 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.4889570213120049,
            "unit": "iter/sec",
            "range": "stddev: 0.01904989587676626",
            "extra": "mean: 2.045169526999996 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.36314107639380916,
            "unit": "iter/sec",
            "range": "stddev: 0.16422782881971223",
            "extra": "mean: 2.7537507183999965 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6222531668445522,
            "unit": "iter/sec",
            "range": "stddev: 0.15640169439359386",
            "extra": "mean: 1.607062934000004 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.24006946758433304,
            "unit": "iter/sec",
            "range": "stddev: 0.15908032899985672",
            "extra": "mean: 4.1654609812000105 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2545136712261812,
            "unit": "iter/sec",
            "range": "stddev: 0.20241069849544588",
            "extra": "mean: 3.9290620232000038 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.336556384123807,
            "unit": "iter/sec",
            "range": "stddev: 0.023213375725936434",
            "extra": "mean: 2.9712703344000033 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.3159311226468193,
            "unit": "iter/sec",
            "range": "stddev: 0.1970013082479861",
            "extra": "mean: 3.1652468792000095 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "98be035f8887469d7a49e9072730c544c319b42d",
          "message": "Merge pull request #1679 from procrastinate-org/renovate/pypi-soupsieve-vulnerability\n\nUpdate dependency soupsieve to v4 [SECURITY]",
          "timestamp": "2026-11-21T00:26:34+01:00",
          "tree_id": "7ea1252f2a8063329af824326e535f32ae997dae",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/98be035f8887469d7a49e9072730c544c319b42d"
        },
        "date": 1795217428860,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.23594130325399432,
            "unit": "iter/sec",
            "range": "stddev: 0.34942746516516626",
            "extra": "mean: 4.2383422750000035 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.36586479576436826,
            "unit": "iter/sec",
            "range": "stddev: 0.10242784698269672",
            "extra": "mean: 2.7332501284000017 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.323066803695193,
            "unit": "iter/sec",
            "range": "stddev: 0.20913871468131603",
            "extra": "mean: 3.0953350470000003 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.4818182242348296,
            "unit": "iter/sec",
            "range": "stddev: 0.1631520875199981",
            "extra": "mean: 2.0754715154000025 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.21877958196120964,
            "unit": "iter/sec",
            "range": "stddev: 0.1609492482845109",
            "extra": "mean: 4.570810452400002 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.25241853929867414,
            "unit": "iter/sec",
            "range": "stddev: 0.15626450894467211",
            "extra": "mean: 3.961674141599997 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3073935719690628,
            "unit": "iter/sec",
            "range": "stddev: 0.22926154181773356",
            "extra": "mean: 3.253158462600004 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.2841088300624923,
            "unit": "iter/sec",
            "range": "stddev: 0.10421362596690087",
            "extra": "mean: 3.519777966000004 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "59eb0f9b188d2ab47f985220422975b5417f6830",
          "message": "Update all dependencies (#1680)\n\nUpdate all dependencies",
          "timestamp": "2026-11-21T04:01:17Z",
          "tree_id": "8672371dbe79621d9d4636c4df57194b783abf9b",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/59eb0f9b188d2ab47f985220422975b5417f6830"
        },
        "date": 1795233810309,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.45737514220205927,
            "unit": "iter/sec",
            "range": "stddev: 0.45353816603132174",
            "extra": "mean: 2.186389044200001 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.8336311037237488,
            "unit": "iter/sec",
            "range": "stddev: 0.006708007614976535",
            "extra": "mean: 1.199571363800004 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.6694956290166206,
            "unit": "iter/sec",
            "range": "stddev: 0.1623014307774796",
            "extra": "mean: 1.4936617307999995 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 1.0667883114852508,
            "unit": "iter/sec",
            "range": "stddev: 0.07643921194958518",
            "extra": "mean: 937.393097800009 msec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.469561319228794,
            "unit": "iter/sec",
            "range": "stddev: 0.04423060436941244",
            "extra": "mean: 2.129647309199993 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.49531866145442593,
            "unit": "iter/sec",
            "range": "stddev: 0.06592798809600041",
            "extra": "mean: 2.018902330599974 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.606190300218166,
            "unit": "iter/sec",
            "range": "stddev: 0.09945108558218704",
            "extra": "mean: 1.6496469832000002 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.5580617951417747,
            "unit": "iter/sec",
            "range": "stddev: 0.16282072739466238",
            "extra": "mean: 1.7919162513999936 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "43d7eaa7692fe0f8899ae09184ab361c5b504b38",
          "message": "Update postgres Docker tag to v19 (#1681)\n\nUpdate postgres Docker tag to v19",
          "timestamp": "2026-11-21T04:00:56Z",
          "tree_id": "3405a7b788155d5558a6a8994ed8338cf4ca0d17",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/43d7eaa7692fe0f8899ae09184ab361c5b504b38"
        },
        "date": 1795233868366,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.19147205322656066,
            "unit": "iter/sec",
            "range": "stddev: 0.8995085719501427",
            "extra": "mean: 5.222694294799998 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.44454994732984565,
            "unit": "iter/sec",
            "range": "stddev: 0.229181521970268",
            "extra": "mean: 2.2494660184000055 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.42521424691968507,
            "unit": "iter/sec",
            "range": "stddev: 0.461715816823116",
            "extra": "mean: 2.351755631999981 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5879224590554983,
            "unit": "iter/sec",
            "range": "stddev: 0.3092790253535923",
            "extra": "mean: 1.7009045744000104 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.26967486776800054,
            "unit": "iter/sec",
            "range": "stddev: 0.6572646071702257",
            "extra": "mean: 3.7081690566000134 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.31727217653016615,
            "unit": "iter/sec",
            "range": "stddev: 0.6184674057227818",
            "extra": "mean: 3.151867935400003 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.393643444772057,
            "unit": "iter/sec",
            "range": "stddev: 0.42773971040590253",
            "extra": "mean: 2.5403700056000162 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.4174634393700034,
            "unit": "iter/sec",
            "range": "stddev: 0.11770281854095727",
            "extra": "mean: 2.395419348599978 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "00ec61390a72ee0893303290a6792b7ccccdbd0a",
          "message": "Merge pull request #1684 from procrastinate-org/fix-flaky-register-worker-test\n\nFix flaky test_register_and_unregister_worker",
          "timestamp": "2026-11-21T23:09:05+01:00",
          "tree_id": "0304496a5fba22fd26f29112eb3e9abddcae1af0",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/00ec61390a72ee0893303290a6792b7ccccdbd0a"
        },
        "date": 1795299080900,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.44211549613978274,
            "unit": "iter/sec",
            "range": "stddev: 0.4684732025910226",
            "extra": "mean: 2.261852409000005 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.7793077276972508,
            "unit": "iter/sec",
            "range": "stddev: 0.03558936500679158",
            "extra": "mean: 1.2831901500000071 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.694627141319646,
            "unit": "iter/sec",
            "range": "stddev: 0.08114707575020168",
            "extra": "mean: 1.4396212593999849 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.9839905280316096,
            "unit": "iter/sec",
            "range": "stddev: 0.10836542490824363",
            "extra": "mean: 1.016269945199997 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.4175118352136272,
            "unit": "iter/sec",
            "range": "stddev: 0.0875122334480342",
            "extra": "mean: 2.3951416838000115 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.45011481536362297,
            "unit": "iter/sec",
            "range": "stddev: 0.09620407875318683",
            "extra": "mean: 2.2216553773999976 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.5946976386259409,
            "unit": "iter/sec",
            "range": "stddev: 0.041637001400917854",
            "extra": "mean: 1.6815267709999944 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.5802098670054577,
            "unit": "iter/sec",
            "range": "stddev: 0.041828702971278116",
            "extra": "mean: 1.7235142952000047 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c552570c4dc7b5d48d57d6ca5b031414cec876e1",
          "message": "Merge pull request #1682 from procrastinate-org/cli-app-load-errors\n\nShow why the CLI couldn't load the app",
          "timestamp": "2026-11-21T23:08:16+01:00",
          "tree_id": "0eeb341985562aeaf0f495add6edd149d0750017",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/c552570c4dc7b5d48d57d6ca5b031414cec876e1"
        },
        "date": 1795299088020,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.3103200976297514,
            "unit": "iter/sec",
            "range": "stddev: 0.049394638157783624",
            "extra": "mean: 3.222479006799999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.526211060345093,
            "unit": "iter/sec",
            "range": "stddev: 0.06592159072710316",
            "extra": "mean: 1.900378147400005 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.411477389011952,
            "unit": "iter/sec",
            "range": "stddev: 0.1584159815036212",
            "extra": "mean: 2.430267194999999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.673353832912933,
            "unit": "iter/sec",
            "range": "stddev: 0.13325327400290612",
            "extra": "mean: 1.485103301000001 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.2645540896804573,
            "unit": "iter/sec",
            "range": "stddev: 0.09491645382370513",
            "extra": "mean: 3.779945345799999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2896872361598353,
            "unit": "iter/sec",
            "range": "stddev: 0.22622527774158208",
            "extra": "mean: 3.451998829000007 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.33308421993391696,
            "unit": "iter/sec",
            "range": "stddev: 0.055402055019818354",
            "extra": "mean: 3.002243697400007 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.35410933756593604,
            "unit": "iter/sec",
            "range": "stddev: 0.1927996814431427",
            "extra": "mean: 2.8239865315999966 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d05b79d187887efd97a7a562fc1332475de8192f",
          "message": "Merge pull request #1683 from procrastinate-org/validate-cron-at-registration\n\nValidate cron expressions when a periodic task is registered",
          "timestamp": "2026-11-21T23:11:37+01:00",
          "tree_id": "e1af31c1fa661bc5c62d3536c6dbe3cacb9d1c69",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/d05b79d187887efd97a7a562fc1332475de8192f"
        },
        "date": 1795299240050,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.5062306797137016,
            "unit": "iter/sec",
            "range": "stddev: 0.030113844394614793",
            "extra": "mean: 1.975384029600002 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.7867502850758971,
            "unit": "iter/sec",
            "range": "stddev: 0.01275513671131787",
            "extra": "mean: 1.2710513348000005 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.637258703683772,
            "unit": "iter/sec",
            "range": "stddev: 0.15923261911026312",
            "extra": "mean: 1.5692214076 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.9828148320383914,
            "unit": "iter/sec",
            "range": "stddev: 0.10239480463435674",
            "extra": "mean: 1.0174856619999986 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.40993785519290454,
            "unit": "iter/sec",
            "range": "stddev: 0.06500303048778637",
            "extra": "mean: 2.439394135799998 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.42993024831514215,
            "unit": "iter/sec",
            "range": "stddev: 0.18872140335385637",
            "extra": "mean: 2.3259586965999945 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.5407152763355684,
            "unit": "iter/sec",
            "range": "stddev: 0.15053640793888676",
            "extra": "mean: 1.8494021600000052 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.5529379747684623,
            "unit": "iter/sec",
            "range": "stddev: 0.0955356544806858",
            "extra": "mean: 1.8085211102000016 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ac849eff2418b1b7d78ae047e0b649ea48c0b1df",
          "message": "Merge pull request #1687 from procrastinate-org/requires-python-3.11.5\n\nRequire Python 3.11.5",
          "timestamp": "2026-11-22T14:08:13+01:00",
          "tree_id": "ec3c2267bbfdc43eb9eecd73c8323f0de70f5167",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/ac849eff2418b1b7d78ae047e0b649ea48c0b1df"
        },
        "date": 1795353106363,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.25914563044997274,
            "unit": "iter/sec",
            "range": "stddev: 0.18395914896913731",
            "extra": "mean: 3.8588341168000015 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.484488657225151,
            "unit": "iter/sec",
            "range": "stddev: 0.02579820512898432",
            "extra": "mean: 2.0640318097999995 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3562985848683519,
            "unit": "iter/sec",
            "range": "stddev: 0.14035694918081007",
            "extra": "mean: 2.806634779000001 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6062959895652269,
            "unit": "iter/sec",
            "range": "stddev: 0.15921762569591663",
            "extra": "mean: 1.6493594172000001 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.23582124639328864,
            "unit": "iter/sec",
            "range": "stddev: 0.1504963348999226",
            "extra": "mean: 4.240500019799995 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2635991731407432,
            "unit": "iter/sec",
            "range": "stddev: 0.054236827442193596",
            "extra": "mean: 3.793638606999997 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.32968358909504364,
            "unit": "iter/sec",
            "range": "stddev: 0.04226340461014373",
            "extra": "mean: 3.033211336800002 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.3098261684478419,
            "unit": "iter/sec",
            "range": "stddev: 0.19595860270097423",
            "extra": "mean: 3.227616327599992 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2f031130b016f6e56c3f7cca4b17e911babca03b",
          "message": "Merge pull request #1688 from procrastinate-org/abort-retry-outcome\n\nImprove retry+abort situation",
          "timestamp": "2026-11-22T22:02:19+01:00",
          "tree_id": "183a3cc50b146099ca937fd17adf9f0be9b66d10",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/2f031130b016f6e56c3f7cca4b17e911babca03b"
        },
        "date": 1795381483315,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.49343884264385257,
            "unit": "iter/sec",
            "range": "stddev: 0.029263794898689525",
            "extra": "mean: 2.0265935990000004 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.7259792776074261,
            "unit": "iter/sec",
            "range": "stddev: 0.1561799300718442",
            "extra": "mean: 1.3774497851999996 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.6400863670480924,
            "unit": "iter/sec",
            "range": "stddev: 0.11348000574258264",
            "extra": "mean: 1.5622891713999991 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.9884472251382028,
            "unit": "iter/sec",
            "range": "stddev: 0.10597730078160583",
            "extra": "mean: 1.0116878014000008 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.4006622704689783,
            "unit": "iter/sec",
            "range": "stddev: 0.04549346530739387",
            "extra": "mean: 2.495867651399999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.4287730948667162,
            "unit": "iter/sec",
            "range": "stddev: 0.046765657521372704",
            "extra": "mean: 2.332235888799994 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.4874678319465865,
            "unit": "iter/sec",
            "range": "stddev: 0.18236436798663822",
            "extra": "mean: 2.051417415599997 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.5329376508042531,
            "unit": "iter/sec",
            "range": "stddev: 0.05408460760690765",
            "extra": "mean: 1.876392104200005 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "03acb0836e95498884abaa3a0143d07b3759974a",
          "message": "Merge pull request #1689 from procrastinate-org/listen-during-drain\n\nKeep listening for abort notifications during graceful shutdown",
          "timestamp": "2026-11-23T00:13:23+01:00",
          "tree_id": "b311bbd0197ca892ce6e27fb3a4c6fb42f2fcd8e",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/03acb0836e95498884abaa3a0143d07b3759974a"
        },
        "date": 1795389411354,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2641290483699231,
            "unit": "iter/sec",
            "range": "stddev: 0.06693100483640436",
            "extra": "mean: 3.786028103199996 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.48704491407215655,
            "unit": "iter/sec",
            "range": "stddev: 0.02756109868368985",
            "extra": "mean: 2.0531987319999985 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3609685279149009,
            "unit": "iter/sec",
            "range": "stddev: 0.183966646654441",
            "extra": "mean: 2.7703246201999976 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.591997668228219,
            "unit": "iter/sec",
            "range": "stddev: 0.17552517056310327",
            "extra": "mean: 1.6891958425999973 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.24969332262859978,
            "unit": "iter/sec",
            "range": "stddev: 0.024152446045984797",
            "extra": "mean: 4.00491286460001 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2657701525880164,
            "unit": "iter/sec",
            "range": "stddev: 0.04057126082106868",
            "extra": "mean: 3.7626497568000046 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.29538030657956066,
            "unit": "iter/sec",
            "range": "stddev: 0.04502875170426563",
            "extra": "mean: 3.385466050800005 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.3272090830833201,
            "unit": "iter/sec",
            "range": "stddev: 0.08023202688887122",
            "extra": "mean: 3.056149880000004 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "68481fdc7c7baa8ce9318497ce3a9c0552ada758",
          "message": "Merge pull request #1690 from procrastinate-org/ci-postgres-versions\n\nTest PostgreSQL 19 in CI + ensure py & pg versions stay consistent",
          "timestamp": "2026-11-23T00:18:19+01:00",
          "tree_id": "2ee58ffcc9355ac36745819a8a451da0d985031c",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/68481fdc7c7baa8ce9318497ce3a9c0552ada758"
        },
        "date": 1795389702717,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.29835417684254395,
            "unit": "iter/sec",
            "range": "stddev: 0.12824491765185714",
            "extra": "mean: 3.351721134200004 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.49622664539724487,
            "unit": "iter/sec",
            "range": "stddev: 0.027919482796140326",
            "extra": "mean: 2.015208190200002 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.3768240006732861,
            "unit": "iter/sec",
            "range": "stddev: 0.1508069326678137",
            "extra": "mean: 2.6537587792000012 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6388095250353987,
            "unit": "iter/sec",
            "range": "stddev: 0.15800601097896605",
            "extra": "mean: 1.5654118494000016 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.23016247072047807,
            "unit": "iter/sec",
            "range": "stddev: 0.1773466653962577",
            "extra": "mean: 4.344756974800009 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.25236236186121214,
            "unit": "iter/sec",
            "range": "stddev: 0.10726758260678483",
            "extra": "mean: 3.962556035 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3152056228413461,
            "unit": "iter/sec",
            "range": "stddev: 0.19186896627888986",
            "extra": "mean: 3.1725322378000045 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.3476776479740398,
            "unit": "iter/sec",
            "range": "stddev: 0.1652972347996624",
            "extra": "mean: 2.8762274648000017 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4ced5c2db1878461addace8bc88aceac776863ec",
          "message": "Lock file maintenance (#1692)\n\nLock file maintenance",
          "timestamp": "2026-11-23T01:30:57Z",
          "tree_id": "901d343c58b3d6a8fce0f0f502f65465614a4137",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/4ced5c2db1878461addace8bc88aceac776863ec"
        },
        "date": 1795397636466,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.36630368326743334,
            "unit": "iter/sec",
            "range": "stddev: 0.44638769241763276",
            "extra": "mean: 2.7299752792000005 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.6290924992885114,
            "unit": "iter/sec",
            "range": "stddev: 0.04006174756112315",
            "extra": "mean: 1.589591357599997 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.5487410247728692,
            "unit": "iter/sec",
            "range": "stddev: 0.11247527677890043",
            "extra": "mean: 1.8223532683999935 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.7228768910280714,
            "unit": "iter/sec",
            "range": "stddev: 0.1459755992705064",
            "extra": "mean: 1.3833614166000046 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.32664446251108575,
            "unit": "iter/sec",
            "range": "stddev: 0.09840573806881124",
            "extra": "mean: 3.0614325812000005 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.1640735007385499,
            "unit": "iter/sec",
            "range": "stddev: 3.0118770555876213",
            "extra": "mean: 6.094829424000002 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.46393457818603073,
            "unit": "iter/sec",
            "range": "stddev: 0.1780816960502399",
            "extra": "mean: 2.1554763258000036 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.44348865354564987,
            "unit": "iter/sec",
            "range": "stddev: 0.24298582944523703",
            "extra": "mean: 2.2548491196000042 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "be8af4a639aece3595c4ba017fc3b44327f32a82",
          "message": "Merge pull request #1691 from procrastinate-org/django-bounds\n\nDrop the Django lower bound and remove support for unmaintained Django versions",
          "timestamp": "2026-11-23T23:07:42+01:00",
          "tree_id": "a45b6807daedf11b1925c014c61a5e459b193658",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/be8af4a639aece3595c4ba017fc3b44327f32a82"
        },
        "date": 1795471856030,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.20374137922752752,
            "unit": "iter/sec",
            "range": "stddev: 2.19107660184069",
            "extra": "mean: 4.908183127999999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.5759168551066245,
            "unit": "iter/sec",
            "range": "stddev: 0.02988819122721799",
            "extra": "mean: 1.7363617527999964 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.461190131315988,
            "unit": "iter/sec",
            "range": "stddev: 0.12278793337020404",
            "extra": "mean: 2.1683031185999995 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.7087094013131671,
            "unit": "iter/sec",
            "range": "stddev: 0.11930271023501983",
            "extra": "mean: 1.4110155702000013 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.24497303502383277,
            "unit": "iter/sec",
            "range": "stddev: 0.5033801780638968",
            "extra": "mean: 4.082081931599992 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.30268232609186124,
            "unit": "iter/sec",
            "range": "stddev: 0.33885551896289057",
            "extra": "mean: 3.3037938253999983 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.4363568182804161,
            "unit": "iter/sec",
            "range": "stddev: 0.12102873115783594",
            "extra": "mean: 2.2917024740000045 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.4315282827674333,
            "unit": "iter/sec",
            "range": "stddev: 0.14016665930512737",
            "extra": "mean: 2.3173452122000016 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b73f39ab7f3e89003571664ec99519700ed573e8",
          "message": "Merge pull request #1693 from procrastinate-org/django-ci\n\nImprove future handling of supported version",
          "timestamp": "2026-11-25T00:57:57+01:00",
          "tree_id": "9a8c601515eee191a347a5431840c145a9d64fda",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/b73f39ab7f3e89003571664ec99519700ed573e8"
        },
        "date": 1795564929306,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.20885685919281718,
            "unit": "iter/sec",
            "range": "stddev: 0.8727178121902268",
            "extra": "mean: 4.787968199199996 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.3382682722148503,
            "unit": "iter/sec",
            "range": "stddev: 0.6201886844640687",
            "extra": "mean: 2.9562335049999975 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.30552428519758384,
            "unit": "iter/sec",
            "range": "stddev: 0.7896663369628862",
            "extra": "mean: 3.2730622357999977 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.5412349392334126,
            "unit": "iter/sec",
            "range": "stddev: 0.23559387792810502",
            "extra": "mean: 1.8476264695999987 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.2016813874751725,
            "unit": "iter/sec",
            "range": "stddev: 0.9339312159747654",
            "extra": "mean: 4.958315749999997 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.26905458418843026,
            "unit": "iter/sec",
            "range": "stddev: 0.44526218590082",
            "extra": "mean: 3.7167179403999966 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.2764064910548097,
            "unit": "iter/sec",
            "range": "stddev: 0.542893236829722",
            "extra": "mean: 3.6178600443999924 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.3031857482744324,
            "unit": "iter/sec",
            "range": "stddev: 0.5199999311628187",
            "extra": "mean: 3.2983080691999986 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "074d86f1f2c19d5cac468dbc38635297fd04363d",
          "message": "Merge pull request #1694 from procrastinate-org/dependency-cooldown\n\nWait 3 days before using new dependency releases",
          "timestamp": "2026-11-25T00:58:29+01:00",
          "tree_id": "4f7fa9737319a12c04cc5fbe916a4731900cae8d",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/074d86f1f2c19d5cac468dbc38635297fd04363d"
        },
        "date": 1795564935430,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.2560517336787884,
            "unit": "iter/sec",
            "range": "stddev: 0.22537445210594512",
            "extra": "mean: 3.9054607662000023 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.4895168188465686,
            "unit": "iter/sec",
            "range": "stddev: 0.0355916412319437",
            "extra": "mean: 2.0428307292 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.35397569445801796,
            "unit": "iter/sec",
            "range": "stddev: 0.174384353984034",
            "extra": "mean: 2.825052724399984 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.6070122147686454,
            "unit": "iter/sec",
            "range": "stddev: 0.17011247096338591",
            "extra": "mean: 1.64741330679999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.22876800770209446,
            "unit": "iter/sec",
            "range": "stddev: 0.13379487697066533",
            "extra": "mean: 4.37124058579999 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.2541887945445219,
            "unit": "iter/sec",
            "range": "stddev: 0.0939422879017374",
            "extra": "mean: 3.9340837262000035 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3217975638691282,
            "unit": "iter/sec",
            "range": "stddev: 0.12740025867232066",
            "extra": "mean: 3.107543724000004 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.29707393892106215,
            "unit": "iter/sec",
            "range": "stddev: 0.09606975369348977",
            "extra": "mean: 3.366165351400002 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ewjoachim@gmail.com",
            "name": "Joachim Jablon",
            "username": "ewjoachim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "dcdfd1392abc3416c04818853235cce890b78710",
          "message": "Merge pull request #1685 from SnakeO/fix-1495-periodic-after-restart\n\nExplain periodic restarts and the seconds column",
          "timestamp": "2026-11-25T01:09:28+01:00",
          "tree_id": "02d1f0b9b0496bf255a9c5142dbbd3a7f2ddecea",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/dcdfd1392abc3416c04818853235cce890b78710"
        },
        "date": 1795565542379,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.42597491626292994,
            "unit": "iter/sec",
            "range": "stddev: 0.5464182261099543",
            "extra": "mean: 2.3475560691999933 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.7952386319848073,
            "unit": "iter/sec",
            "range": "stddev: 0.034113440414517915",
            "extra": "mean: 1.2574841811999704 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.5466513073553236,
            "unit": "iter/sec",
            "range": "stddev: 0.9703656575457053",
            "extra": "mean: 1.8293196897999906 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.9373774097237816,
            "unit": "iter/sec",
            "range": "stddev: 0.19914684622573478",
            "extra": "mean: 1.0668061653999872 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.3887687604995633,
            "unit": "iter/sec",
            "range": "stddev: 0.36182269454145405",
            "extra": "mean: 2.5722231351999882 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.4386982161856174,
            "unit": "iter/sec",
            "range": "stddev: 0.10379909249015833",
            "extra": "mean: 2.279471315599994 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.5060430332694229,
            "unit": "iter/sec",
            "range": "stddev: 0.1483679388235108",
            "extra": "mean: 1.976116524200006 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.512212508167774,
            "unit": "iter/sec",
            "range": "stddev: 0.19001321225621148",
            "extra": "mean: 1.9523146820000192 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "de0a2c0d270a0005d03161094267216fb41600fd",
          "message": "Lock file maintenance (#1696)\n\nLock file maintenance",
          "timestamp": "2026-11-30T01:52:15Z",
          "tree_id": "78da546e1714c2d0a33564959816d364a2c0b67b",
          "url": "https://github.com/procrastinate-org/procrastinate/commit/de0a2c0d270a0005d03161094267216fb41600fd"
        },
        "date": 1796003754035,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[psycopg_connector]",
            "value": 0.24825600623581862,
            "unit": "iter/sec",
            "range": "stddev: 0.9283868567014482",
            "extra": "mean: 4.028099924600008 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_jobs[aiopg_connector]",
            "value": 0.4917993612728057,
            "unit": "iter/sec",
            "range": "stddev: 0.20582249074105322",
            "extra": "mean: 2.0333495298 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[psycopg_connector]",
            "value": 0.40698065649582893,
            "unit": "iter/sec",
            "range": "stddev: 0.3131684791605936",
            "extra": "mean: 2.457119236600005 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_async.py::test_benchmark_1000_async_batch_jobs[aiopg_connector]",
            "value": 0.638526347229541,
            "unit": "iter/sec",
            "range": "stddev: 0.36894201826423506",
            "extra": "mean: 1.566106088400005 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[sync_psycopg_connector]",
            "value": 0.27941699326267455,
            "unit": "iter/sec",
            "range": "stddev: 0.21527175104064317",
            "extra": "mean: 3.5788803977999977 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_jobs[psycopg2_connector]",
            "value": 0.30994569608271705,
            "unit": "iter/sec",
            "range": "stddev: 0.343754974888731",
            "extra": "mean: 3.2263716278000003 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[sync_psycopg_connector]",
            "value": 0.3214249418338442,
            "unit": "iter/sec",
            "range": "stddev: 0.36464364964517476",
            "extra": "mean: 3.111146242399991 sec\nrounds: 5"
          },
          {
            "name": "tests/benchmarks/test_benchmark_sync.py::test_benchmark_1000_sync_batch_jobs[psycopg2_connector]",
            "value": 0.3181464767936769,
            "unit": "iter/sec",
            "range": "stddev: 0.10801674937952063",
            "extra": "mean: 3.1432062679999944 sec\nrounds: 5"
          }
        ]
      }
    ]
  }
}